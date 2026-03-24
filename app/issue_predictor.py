"""
Issue Risk Prediction Model (Random Forest Classifier).
"""

from __future__ import annotations

import datetime
import os
from typing import Any

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split

# Ensure matplotlib is non-interactive for server use
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

from app.schemas import FullAnalysisResponse

MODEL_PATH = os.path.join(os.path.dirname(__file__), "issue_predictor.pkl")
FEATURE_NAMES = [
    "open_issues_count",
    "forks",
    "stars",
    "watchers",
    "age_in_days",
    "contributor_count",
    "commit_frequency",
    "has_readme",
    "has_license",
    "code_quality_score",
    "avg_file_complexity"
]

def extract_features(repo: FullAnalysisResponse) -> list[float]:
    """Feature engineering function."""
    
    # Calculate age_in_days
    age_in_days = 365.0  # Default 1 year if missing
    if repo.created_at:
        try:
            created_str = repo.created_at.replace("Z", "+00:00")
            created = datetime.datetime.fromisoformat(created_str)
            now = datetime.datetime.now(datetime.timezone.utc)
            age_in_days = max(1, (now - created).days)
        except Exception:
            pass
            
    # Calculate commit frequency (commits / days)
    # We don't have total commits natively from GitHub fast. We approximate via
    # assumed size or set a heuristic (we simulate in the training). 
    # For real use, let's proxy with contributors * 10 / age_in_days
    commit_freq = (len(repo.contributors) * 10.0) / float(age_in_days)

    features = {
        "open_issues_count": float(repo.open_issues),
        "forks": float(repo.forks),
        "stars": float(repo.stars),
        "watchers": float(repo.watchers),
        "age_in_days": float(age_in_days),
        "contributor_count": float(len(repo.contributors)),
        "commit_frequency": commit_freq,
        "has_readme": 1.0 if repo.ml_analysis.health_score.has_readme else 0.0,
        "has_license": 1.0 if repo.ml_analysis.health_score.has_license else 0.0,
        "code_quality_score": float(repo.ml_analysis.code_quality.overall),
        "avg_file_complexity": float(repo.ml_analysis.complexity.avg_file_size_lines)
    }
    
    # Return in exactly the target FEATURE_NAMES order
    return [features[f] for f in FEATURE_NAMES]


def train_model() -> None:
    """Simulate 200 repos, train a Random Forest, print metrics, save artifacts."""
    np.random.seed(42)
    n_samples = 200

    # 1. Simulate exactly 200 repos
    data = {
        "open_issues_count": np.random.randint(0, 500, n_samples),
        "forks": np.random.randint(0, 1000, n_samples),
        "stars": np.random.randint(10, 5000, n_samples),
        "watchers": np.random.randint(10, 5000, n_samples),
        "age_in_days": np.random.randint(30, 3650, n_samples),
        "contributor_count": np.random.randint(1, 150, n_samples),
        "commit_frequency": np.random.uniform(0.1, 10.0, n_samples),
        "has_readme": np.random.choice([0, 1], n_samples, p=[0.2, 0.8]),
        "has_license": np.random.choice([0, 1], n_samples, p=[0.3, 0.7]),
        "code_quality_score": np.random.uniform(2.0, 10.0, n_samples),
        "avg_file_complexity": np.random.uniform(50.0, 1500.0, n_samples)
    }

    df = pd.DataFrame(data)
    
    # 2. Label criteria: Use (open_issues / stars) ratio
    # If ratio > 0.05 (e.g., more than 5 issues per 100 stars), mark "High Bug Risk" (1) else "Low Bug Risk" (0)
    ratio = df["open_issues_count"] / df["stars"]
    # We'll adjust threshold slightly to get a more balanced dataset in simulation
    threshold = np.percentile(ratio, 70) # Top 30% most risky
    y = (ratio > threshold).astype(int)

    X = df[FEATURE_NAMES]

    # 3. Train/Test Split (80/20)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    print(f"Data split: {len(X_train)} training, {len(X_test)} testing")

    # Train Random Forest
    clf = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)
    clf.fit(X_train, y_train)

    # 4. Metrics
    y_pred = clf.predict(X_test)
    print("--- Model Metrics ---")
    print(f"Accuracy:  {accuracy_score(y_test, y_pred):.3f}")
    print(f"Precision: {precision_score(y_test, y_pred):.3f}")
    print(f"Recall:    {recall_score(y_test, y_pred):.3f}")
    print(f"F1 Score:  {f1_score(y_test, y_pred):.3f}")

    # 5. Feature Importance Graph
    importances = clf.feature_importances_
    indices = np.argsort(importances)
    plt.figure(figsize=(10, 6))
    plt.title("Feature Importances")
    plt.barh(range(len(indices)), importances[indices], color="b", align="center")
    plt.yticks(range(len(indices)), [FEATURE_NAMES[i] for i in indices])
    plt.xlabel("Relative Importance")
    plt.tight_layout()
    plt.savefig("feature_importance.png")
    print("Saved feature_importance.png")
    plt.clf()

    # 6. Confusion Matrix Graph
    cm = confusion_matrix(y_test, y_pred)
    fig, ax = plt.subplots(figsize=(6, 6))
    cax = ax.matshow(cm, cmap=plt.cm.Blues)
    fig.colorbar(cax)
    for (i, j), val in np.ndenumerate(cm):
        ax.text(j, i, f'{val}', ha='center', va='center')
    ax.set_xticklabels([''] + ['Low Risk', 'High Risk'])
    ax.set_yticklabels([''] + ['Low Risk', 'High Risk'])
    plt.xlabel('Predicted')
    plt.ylabel('True')
    plt.title('Confusion Matrix')
    plt.tight_layout()
    plt.savefig("confusion_matrix.png")
    print("Saved confusion_matrix.png")
    plt.clf()

    # 7. Save Model
    joblib.dump(clf, MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")


def predict_risk(repo: FullAnalysisResponse) -> dict[str, Any]:
    """Predict issue/bug risk for a single repo."""
    if not os.path.exists(MODEL_PATH):
        # Auto-train if missing
        train_model()

    clf: RandomForestClassifier = joblib.load(MODEL_PATH)
    
    features_list = extract_features(repo)
    X_input = np.array(features_list).reshape(1, -1)
    
    # Predict risk class (0 = Low, 1 = High) and proba
    prediction = clf.predict(X_input)[0]
    proba = clf.predict_proba(X_input)[0]
    
    risk_level = "High Bug Risk" if prediction == 1 else "Low Bug Risk"
    confidence = float(max(proba))

    # Calculate top factors locally for this prediction by multiplying 
    # the feature values with feature importances
    importances = clf.feature_importances_
    
    # Simple relative local contribution (heuristic)
    contributions = np.abs(np.array(features_list) * importances) 
    # normalize
    if np.sum(contributions) > 0:
        contributions = contributions / np.sum(contributions)
        
    top_indices = np.argsort(contributions)[::-1][:3]
    top_factors = [FEATURE_NAMES[i] for i in top_indices]

    return {
        "risk_level": risk_level,
        "confidence": round(confidence, 3),
        "top_factors": top_factors
    }


if __name__ == "__main__":
    # If run natively, just train
    train_model()

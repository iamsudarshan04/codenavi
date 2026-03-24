import joblib
from sklearn.ensemble import RandomForestClassifier

def train_and_save(X, y, out_path: str):
    clf = RandomForestClassifier(n_estimators=50, random_state=42)
    clf.fit(X, y)
    joblib.dump(clf, out_path)

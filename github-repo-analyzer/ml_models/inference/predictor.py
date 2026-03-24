import joblib
import numpy as np

class RepoPredictor:
    """Make predictions on repository data"""
    
    def __init__(self, model_path: str):
        self.model = joblib.load(model_path)
    
    def predict_popularity(self, features: dict) -> str:
        """Predict repository popularity category"""
        # Convert features to the format expected by the model
        feature_array = np.array([[
            features.get('stars', 0),
            features.get('forks', 0),
            features.get('watchers', 0),
            features.get('open_issues', 0)
        ]])
        
        prediction = self.model.predict(feature_array)[0]
        return prediction
    
    def predict_quality_score(self, repo_data: dict) -> float:
        """Calculate a quality score for a repository"""
        score = 0.0
        
        # Basic quality metrics
        if repo_data.get('description'):
            score += 0.2
        if repo_data.get('readme'):
            score += 0.3
        if repo_data.get('license'):
            score += 0.2
        
        # Activity metrics
        if repo_data.get('recent_commits', 0) > 0:
            score += 0.3
        
        return min(score, 1.0)

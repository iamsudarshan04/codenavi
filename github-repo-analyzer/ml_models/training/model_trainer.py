from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pandas as pd
import joblib

class ModelTrainer:
    """Train ML models for repository analysis"""
    
    def __init__(self):
        self.model = None
    
    def train_popularity_predictor(self, features: pd.DataFrame, target: pd.Series):
        """Train a model to predict repository popularity"""
        X_train, X_test, y_train, y_test = train_test_split(
            features, target, test_size=0.2, random_state=42
        )
        
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        
        predictions = self.model.predict(X_test)
        accuracy = accuracy_score(y_test, predictions)
        
        print(f"Model accuracy: {accuracy:.2f}")
        return self.model
    
    def save_model(self, filepath: str):
        """Save the trained model"""
        if self.model:
            joblib.dump(self.model, filepath)
    
    def load_model(self, filepath: str):
        """Load a trained model"""
        self.model = joblib.load(filepath)
        return self.model

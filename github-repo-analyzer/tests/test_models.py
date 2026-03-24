import pytest
from ml_models.training.model_trainer import ModelTrainer
from ml_models.inference.predictor import RepoPredictor
import pandas as pd

def test_model_trainer():
    """Test the model trainer functionality"""
    trainer = ModelTrainer()
    
    # Create dummy data
    features = pd.DataFrame({
        'stars': [100, 500, 1000],
        'forks': [10, 50, 100],
        'watchers': [20, 100, 200],
        'open_issues': [5, 25, 50]
    })
    target = pd.Series(['low', 'medium', 'high'])
    
    # Test training
    model = trainer.train_popularity_predictor(features, target)
    assert model is not None

def test_repo_predictor():
    """Test the repository predictor"""
    # This test requires a trained model
    # For now, we'll test the initialization
    try:
        predictor = RepoPredictor("dummy_model_path")
    except FileNotFoundError:
        # Expected if model doesn't exist
        pass
    
    # Test quality score calculation
    repo_data = {
        'description': 'Test repo',
        'readme': True,
        'license': 'MIT',
        'recent_commits': 5
    }
    
    # Create a predictor instance without loading a model
    predictor = RepoPredictor.__new__(RepoPredictor)
    score = predictor.predict_quality_score(repo_data)
    assert 0 <= score <= 1

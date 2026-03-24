import joblib
from typing import Dict, Tuple

_model = None

def load_model(path: str):
    global _model
    if _model is None:
        _model = joblib.load(path)
    return _model

def predict(features: Dict) -> Tuple[str, float]:
    model = _model
    if model is None:
        raise RuntimeError("Model not loaded")
    # Return dummy risk and confidence for placeholder
    return ("low", 0.85)

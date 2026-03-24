import pytest
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_root():
    """Test the root endpoint"""
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "GitHub Repo Analyzer API"}

def test_get_repo_analysis():
    """Test repository analysis endpoint"""
    response = client.get("/api/repos/facebook/react")
    assert response.status_code == 200
    data = response.json()
    assert "name" in data
    assert "owner" in data

def test_search_repositories():
    """Test repository search endpoint"""
    response = client.get("/api/repos/search?query=react")
    assert response.status_code == 200
    data = response.json()
    assert "results" in data
    assert isinstance(data["results"], list)

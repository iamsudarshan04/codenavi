import requests
from typing import Dict, List

class GitHubClient:
    """GitHub API client"""
    
    def __init__(self, token: str = None):
        self.token = token
        self.base_url = "https://api.github.com"
    
    def get_repository(self, owner: str, repo: str) -> Dict:
        """Get repository information"""
        url = f"{self.base_url}/repos/{owner}/{repo}"
        headers = {}
        if self.token:
            headers["Authorization"] = f"token {self.token}"
        
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
    
    def get_repository_commits(self, owner: str, repo: str) -> List[Dict]:
        """Get repository commits"""
        url = f"{self.base_url}/repos/{owner}/{repo}/commits"
        headers = {}
        if self.token:
            headers["Authorization"] = f"token {self.token}"
        
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        return response.json()

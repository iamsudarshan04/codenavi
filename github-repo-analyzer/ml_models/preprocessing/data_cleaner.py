import pandas as pd
import re

class DataCleaner:
    """Data preprocessing utilities"""
    
    def clean_code_snippets(self, code: str) -> str:
        """Clean and normalize code snippets"""
        # Remove comments
        code = re.sub(r'#.*', '', code)
        # Remove extra whitespace
        code = re.sub(r'\s+', ' ', code).strip()
        return code
    
    def normalize_repository_data(self, repo_data: dict) -> dict:
        """Normalize repository data for ML processing"""
        normalized = {}
        # Extract relevant features
        normalized['stars'] = repo_data.get('stargazers_count', 0)
        normalized['forks'] = repo_data.get('forks_count', 0)
        normalized['watchers'] = repo_data.get('watchers_count', 0)
        normalized['open_issues'] = repo_data.get('open_issues_count', 0)
        return normalized

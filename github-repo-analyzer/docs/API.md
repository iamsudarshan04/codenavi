# API Documentation

## Endpoints

### GET /api/repos/{owner}/{repo}
Analyze a GitHub repository.

**Parameters:**
- `owner` (string): Repository owner
- `repo` (string): Repository name

**Response:**
```json
{
  "name": "repository-name",
  "owner": "owner-name",
  "description": "Repository description",
  "language": "Python",
  "stars": 1000,
  "forks": 200,
  "quality_score": 0.85
}
```

### GET /api/repos/search
Search for repositories.

**Parameters:**
- `query` (string): Search query
- `limit` (integer, optional): Number of results (default: 10)

**Response:**
```json
{
  "results": [
    {
      "name": "repository-name",
      "owner": "owner-name",
      "description": "Repository description",
      "stars": 1000
    }
  ],
  "total_count": 50
}
```

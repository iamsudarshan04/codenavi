# Setup Guide

## Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL (optional)

## Backend Setup

1. Install dependencies:
```bash
cd backend
pip install -r ../requirements.txt
```

2. Set up environment variables:
```bash
export GITHUB_TOKEN=your_github_token
export DATABASE_URL=your_database_url
```

3. Run the server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start the development server:
```bash
npm start
```

The application will be available at http://localhost:3000

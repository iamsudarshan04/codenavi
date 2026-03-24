# GitHub Repository Analyzer - Complete Architecture

## 🏗️ System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    GitHub Repository Analyzer                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌──────────────┐ │
│  │   Frontend      │    │   Backend API   │    │ External APIs│ │
│  │   (React)       │◄──►│   (FastAPI)     │◄──►│              │ │
│  │                 │    │                 │    │ • GitHub API │ │
│  │ • Dashboard     │    │ • Analysis      │    │ • OpenAI API │ │
│  │ • Comparison    │    │ • Comparison    │    │ • Anthropic  │ │
│  │ • Chatbot       │    │ • Chatbot       │    │              │ │
│  │ • Export PDF    │    │ • ML Models     │    │              │ │
│  └─────────────────┘    └─────────────────┘    └──────────────┘ │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    Data Layer                               │ │
│  │                                                         │ │
│  │ • SQLite Database (Repository Cache)                      │ │
│  │ • ML Models (Health, Quality, Risk)                      │ │
│  │ • Mock Data (Development)                                 │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
github-repo-analyzer/
├── README.md                    # Main documentation
├── requirements.txt             # Python dependencies
├── .env.example                # Environment variables template
├── vercel.json                 # Vercel deployment config
├── render.yaml                 # Render deployment config
├── ARCHITECTURE.md             # This file
│
├── backend/                    # FastAPI Backend
│   ├── main.py                 # FastAPI application entry point
│   ├── config.py               # Configuration management
│   ├── api/
│   │   └── endpoints.py        # API routes and handlers
│   ├── core/
│   │   └── analyzer.py         # Core analysis logic
│   ├── database/
│   │   └── models.py           # Database models
│   ├── utils/
│   │   └── github_client.py    # GitHub API client
│   ├── ml_models/
│   │   ├── preprocessing/
│   │   │   └── data_cleaner.py
│   │   ├── training/
│   │   │   └── model_trainer.py
│   │   └── inference/
│   │       └── predictor.py
│   └── Dockerfile              # Container configuration
│
├── frontend/                   # React Frontend
│   ├── package.json            # Node.js dependencies
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── public/
│   │   └── index.html          # HTML template
│   └── src/
│       ├── index.js            # React entry point
│       ├── index.css           # Global styles
│       ├── App.js              # Main App component
│       ├── components/         # React components
│       │   ├── Home.js         # Landing page
│       │   ├── Dashboard.js    # Analysis dashboard
│       │   ├── RepoComparison.js # Comparison view
│       │   ├── AIChatbot.js    # AI chat interface
│       │   ├── RepoHeaderCard.js
│       │   ├── AISummaryCard.js
│       │   ├── HealthScoreCard.js
│       │   ├── CodeQualityCard.js
│       │   ├── TechStackCard.js
│       │   ├── ComplexityTable.js
│       │   ├── IssueRiskCard.js
│       │   └── AISuggestionsCard.js
│       ├── services/
│       │   └── api.js          # API service layer
│       └── utils/
│           └── mockData.js     # Mock data generator
│
├── datasets/                   # Data storage
│   ├── raw/                    # Raw data files
│   └── processed/              # Processed data
│
├── docs/                      # Documentation
│   ├── API.md                 # API documentation
│   └── SETUP.md               # Setup instructions
│
└── tests/                     # Test files
    ├── test_api.py
    └── test_models.py
```

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Data Flow Diagram                        │
└─────────────────────────────────────────────────────────────────┘

1. Repository Analysis Flow:
   User Input → Frontend → API → GitHub API → ML Models → Database → Response

2. Repository Comparison Flow:
   User Input → Frontend → API → Parallel Analysis → Comparison Logic → Response

3. AI Chatbot Flow:
   User Question → Frontend → API → AI Provider (OpenAI/Anthropic) → Response

Detailed Flow:
┌─────────┐    ┌──────────┐    ┌─────────────┐    ┌──────────────┐
│  User   │───►│ Frontend │───►│ Backend API │───►│ External APIs │
│Input/URL│    │  React   │    │  FastAPI    │    │GitHub/AI APIs│
└─────────┘    └──────────┘    └─────────────┘    └──────────────┘
                     │                   │                    │
                     │                   │                    │
                     ▼                   ▼                    ▼
              ┌──────────┐    ┌─────────────┐    ┌──────────────┐
              │  State   │    │   ML Models  │    │   Database   │
              │Management│    │  Analysis   │    │   Cache      │
              └──────────┘    └─────────────┘    └──────────────┘
```

## 🎯 Component Architecture

### Frontend Components (React)

```
App.js (Root Component)
├── Router
├── State Management (useState)
│   ├── analysisData
│   ├── comparisonData
│   └── navigation state
├── Routes
│   ├── Home.js
│   │   ├── Mode Toggle (Single/Compare)
│   │   ├── URL Input Forms
│   │   └── Loading/Error States
│   ├── Dashboard.js
│   │   ├── RepoHeaderCard
│   │   ├── AISummaryCard
│   │   ├── HealthScoreCard
│   │   ├── CodeQualityCard
│   │   ├── TechStackCard
│   │   ├── ComplexityTable
│   │   ├── IssueRiskCard
│   │   ├── AISuggestionsCard
│   │   └── Export PDF Functionality
│   └── RepoComparison.js
│       ├── Repository Cards
│       ├── Comparison Table
│       ├── Winner Indicators
│       └── Export PDF Functionality
└── AIChatbot.js (Floating Component)
    ├── Chat Interface
    ├── Message History
    ├── Suggested Questions
    └── AI Provider Integration
```

### Backend Components (FastAPI)

```
main.py (Application Entry)
├── CORS Configuration
├── Route Registration
├── Health Check Endpoint
└── API Documentation

api/endpoints.py (API Routes)
├── Repository Analysis
│   ├── GET /api/repos/{owner}/{repo}
│   └── POST /api/repos/analyze
├── Repository Comparison
│   └── POST /api/compare
├── AI Chatbot
│   └── POST /api/chat
├── Search
│   └── GET /api/repos/search
└── Error Handling

core/analyzer.py (Business Logic)
├── Repository Analysis Engine
├── Data Processing Pipeline
├── ML Model Integration
└── Score Calculations

utils/github_client.py (External API)
├── GitHub API Client
├── Rate Limiting
├── Error Handling
└── Data Parsing
```

## 🔧 Technology Stack Details

### Frontend Stack
```
React 18.2.0
├── Core Library
├── Hooks (useState, useEffect)
├── Router (react-router-dom 6.8.0)
└── Strict Mode

Styling
├── Tailwind CSS 3.2.7
├── Custom Dark Theme
├── Responsive Design
└── CSS Variables

Data Visualization
├── Recharts 2.5.0
├── React Circular Progressbar 2.1.0
└── Custom Charts

HTTP Client
├── Axios 1.3.4
├── Interceptors
├── Error Handling
└── Mock Data Support

Icons
├── Lucide React 0.263.1
└── Custom SVG Icons

PDF Export
├── jsPDF 2.5.1
├── html2canvas 1.4.1
└── Canvas Rendering
```

### Backend Stack
```
FastAPI 0.104.1
├── Modern Python Web Framework
├── Automatic API Documentation
├── Type Hints
└── Async Support

Python 3.11
├── Core Language
├── Async/Await
├── Type Hints
└── Modern Syntax

Data Processing
├── Pandas 2.1.3
├── NumPy 1.24.3
├── Requests 2.31.0
└── JSON Processing

Machine Learning
├── Scikit-learn 1.3.2
├── Model Training
├── Predictions
└── Feature Engineering

Database
├── SQLAlchemy 2.0.23
├── SQLite (Default)
├── PostgreSQL Support
└── ORM Models

AI Integration
├── OpenAI 1.3.7
├── Anthropic 0.7.8
├── GPT-3.5 Turbo
└── Claude 3 Haiku
```

## 🗄️ Data Architecture

### Database Schema
```sql
-- Repository Table
CREATE TABLE repositories (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    owner VARCHAR(255) NOT NULL,
    url VARCHAR(500) UNIQUE NOT NULL,
    description TEXT,
    language VARCHAR(100),
    stars INTEGER DEFAULT 0,
    forks INTEGER DEFAULT 0,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    cached_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analysis Results Table
CREATE TABLE analysis_results (
    id INTEGER PRIMARY KEY,
    repository_id INTEGER REFERENCES repositories(id),
    health_score INTEGER,
    code_quality INTEGER,
    risk_level VARCHAR(50),
    ai_summary TEXT,
    analysis_data JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Data Models
```python
# Repository Model
class Repository(Base):
    __tablename__ = "repositories"
    
    id = Column(Integer, primary_key=True)
    name = Column(String, index=True)
    owner = Column(String)
    url = Column(String, unique=True)
    description = Column(Text)
    language = Column(String)
    stars = Column(Integer)
    forks = Column(Integer)
    created_at = Column(DateTime)
    updated_at = Column(DateTime)

# Analysis Result Model
class AnalysisResult(Base):
    __tablename__ = "analysis_results"
    
    id = Column(Integer, primary_key=True)
    repository_id = Column(Integer, ForeignKey("repositories.id"))
    health_score = Column(Integer)
    code_quality = Column(Integer)
    risk_level = Column(String)
    ai_summary = Column(Text)
    analysis_data = Column(JSON)
    created_at = Column(DateTime)
```

## 🔐 Security Architecture

### Authentication & Authorization
```
┌─────────────────────────────────────────────────────────┐
│                    Security Layer                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  API Keys                                               │
│  ├── GitHub Token (Optional)                           │
│  ├── OpenAI API Key                                     │
│  └── Anthropic API Key                                 │
│                                                         │
│  CORS Configuration                                     │
│  ├── Allowed Origins                                   │
│  ├── Credentials Support                                │
│  └── Methods/Headers                                    │
│                                                         │
│  Input Validation                                       │
│  ├── URL Validation                                     │
│  ├── Pydantic Models                                   │
│  └── Error Handling                                     │
│                                                         │
│  Rate Limiting                                          │
│  ├── GitHub API Limits                                 │
│  ├── AI API Limits                                     │
│  └── Request Throttling                                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Environment Variables
```bash
# API Keys
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxx

# Database
DATABASE_URL=sqlite:///./github_analyzer.db

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=false

# Frontend
REACT_APP_API_URL=http://localhost:8000
REACT_APP_USE_MOCK_DATA=true
```

## 🚀 Deployment Architecture

### Frontend Deployment (Vercel)
```
┌─────────────────────────────────────────────────────────┐
│                    Vercel Deployment                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Build Process                                          │
│  ├── npm install                                        │
│  ├── npm run build                                     │
│  └── Static Files Generation                           │
│                                                         │
│  Configuration                                         │
│  ├── vercel.json                                       │
│  ├── Environment Variables                             │
│  └── API Proxy Configuration                          │
│                                                         │
│  CDN & Edge Network                                    │
│  ├── Global Distribution                               │
│  ├── Automatic HTTPS                                   │
│  └── Performance Optimization                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Backend Deployment (Render)
```
┌─────────────────────────────────────────────────────────┐
│                     Render Deployment                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Build Process                                          │
│  ├── Python Environment Setup                          │
│  ├── pip install -r requirements.txt                   │
│  └── Application Start                                │
│                                                         │
│  Configuration                                         │
│  ├── render.yaml                                       │
│  ├── Environment Variables                             │
│  └── Health Checks                                     │
│                                                         │
│  Infrastructure                                        │
│  ├── Load Balancing                                    │
│  ├── Auto-scaling                                      │
│  └── Monitoring                                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 🔄 API Architecture

### RESTful Endpoints
```
Repository Analysis:
├── GET /api/repos/{owner}/{repo}
│   └── Returns: Repository data + analysis
├── POST /api/repos/analyze
│   └── Request: { repo_url }
│   └── Returns: Full analysis results

Repository Comparison:
├── POST /api/compare
│   └── Request: { repo1_url, repo2_url }
│   └── Returns: Side-by-side comparison

AI Chatbot:
├── POST /api/chat
│   └── Request: { question, repo_data, conversation_history }
│   └── Returns: { answer, conversation_history }

Search:
├── GET /api/repos/search
│   └── Query: { query, limit }
│   └── Returns: Search results

Health:
├── GET /health
│   └── Returns: Service status
└── GET /
    └── Returns: API information
```

### Request/Response Models
```python
# Request Models
class RepoAnalysisRequest(BaseModel):
    repo_url: str

class ComparisonRequest(BaseModel):
    repo1_url: str
    repo2_url: str

class ChatRequest(BaseModel):
    question: str
    repo_data: Dict
    conversation_history: Optional[List[Dict]] = []

# Response Models
class AnalysisResponse(BaseModel):
    repository: Dict
    healthScore: Dict
    codeQuality: Dict
    techStack: Dict
    riskAnalysis: Dict
    aiSummary: Dict
    suggestions: Dict

class ComparisonResponse(BaseModel):
    repo1: Dict
    repo2: Dict
    comparison: Dict
```

## 🎨 UI/UX Architecture

### Design System
```
┌─────────────────────────────────────────────────────────┐
│                    Design System                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Color Palette                                         │
│  ├── Dark Theme: #0f172a (background)                 │
│  ├── Surface: #1e293b                                 │
│  ├── Border: #334155                                   │
│  ├── Text: #e2e8f0                                     │
│  ├── Accent: #3b82f6                                   │
│  └── Success/Warning/Danger                           │
│                                                         │
│  Typography                                           │
│  ├── Font: System UI Stack                             │
│  ├── Sizes: xs, sm, base, lg, xl, 2xl, 3xl           │
│  └── Weights: normal, medium, semibold, bold         │
│                                                         │
│  Spacing System                                       │
│  ├── Tailwind Spacing Scale                           │
│  ├── Consistent Margins/Padding                       │
│  └── Responsive Breakpoints                           │
│                                                         │
│  Component Library                                     │
│  ├── Cards, Buttons, Forms                            │
│  ├── Charts & Progress Bars                          │
│  ├── Modals & Overlays                               │
│  └── Responsive Grid                                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Component Hierarchy
```
Layout Components
├── App.js (Root)
├── Router
└── Page Components

Page Components
├── Home.js
│   ├── Header
│   ├── Mode Toggle
│   ├── Input Forms
│   └── Footer
├── Dashboard.js
│   ├── Header (Export PDF)
│   ├── Grid Layout
│   └── Component Cards
└── RepoComparison.js
    ├── Header (Back/Export)
    ├── Repository Cards
    ├── Comparison Table
    └── Winner Summary

Card Components
├── RepoHeaderCard.js
├── AISummaryCard.js
├── HealthScoreCard.js (Circular Progress)
├── CodeQualityCard.js (Progress Bars)
├── TechStackCard.js (Badges)
├── ComplexityTable.js (Table)
├── IssueRiskCard.js (Risk Indicators)
└── AISuggestionsCard.js (List Items)

Interactive Components
├── AIChatbot.js
│   ├── Floating Button
│   ├── Chat Window
│   ├── Message Bubbles
│   └── Input Field
├── Forms & Inputs
├── Buttons & Links
└── Loading States
```

## 🔍 Monitoring & Analytics

### Performance Monitoring
```
Frontend Metrics:
├── Page Load Time
├── Component Render Time
├── API Response Time
└── User Interaction Tracking

Backend Metrics:
├── API Response Times
├── Error Rates
├── Database Query Performance
└── External API Latency

Health Checks:
├── Service Availability
├── Database Connectivity
├── External API Status
└── Resource Usage
```

### Logging Strategy
```
Frontend Logging:
├── Console Logs (Development)
├── Error Tracking
├── User Actions
└── Performance Metrics

Backend Logging:
├── Request/Response Logging
├── Error Details
├── API Call Tracking
└── System Events

Log Levels:
├── DEBUG (Development)
├── INFO (General)
├── WARNING (Issues)
├── ERROR (Failures)
└── CRITICAL (System)
```

## 🧪 Testing Architecture

### Frontend Testing
```
Unit Tests:
├── Component Testing
├── Function Testing
├── Hook Testing
└── Utility Testing

Integration Tests:
├── API Integration
├── Component Integration
└── User Flow Testing

E2E Tests:
├── User Journeys
├── Form Submissions
├── Dashboard Interactions
└── Chatbot Functionality
```

### Backend Testing
```
Unit Tests:
├── API Endpoint Testing
├── Model Testing
├── Service Testing
└── Utility Testing

Integration Tests:
├── Database Integration
├── External API Integration
├── ML Model Integration
└── AI Provider Integration

Performance Tests:
├── Load Testing
├── Stress Testing
└── API Rate Limiting
```

## 🔄 State Management Architecture

### Frontend State
```
Global State (App.js):
├── analysisData: Object | null
├── comparisonData: Object | null
└── navigationState: String

Local State (Components):
├── Home Component:
│   ├── mode: 'single' | 'compare'
│   ├── repoUrl: String
│   ├── repo1Url: String
│   ├── repo2Url: String
│   ├── isLoading: Boolean
│   └── error: String
├── Dashboard Component:
│   ├── analysisData: Object
│   └── exportLoading: Boolean
├── RepoComparison Component:
│   ├── comparisonData: Object
│   └── exportLoading: Boolean
└── AIChatbot Component:
    ├── isOpen: Boolean
    ├── messages: Array
    ├── inputValue: String
    ├── isLoading: Boolean
    └── error: String

State Flow:
User Action → Local State → Global State → Component Re-render → UI Update
```

### Backend State
```
Request/Response State:
├── Request Validation
├── Business Logic Processing
├── External API Calls
├── Database Operations
├── Response Formatting
└── Error Handling

Session State:
├── API Rate Limiting
├── Cache Management
├── Connection Pooling
└── Request Context
```

## 🎯 Performance Optimization

### Frontend Optimization
```
Code Splitting:
├── Lazy Loading Components
├── Route-based Splitting
├── Dynamic Imports
└── Bundle Size Reduction

Rendering Optimization:
├── React.memo Usage
├── useCallback/useMemo
├── Virtual Scrolling
└── Debounced Inputs

Asset Optimization:
├── Image Optimization
├── Font Optimization
├── CSS Minification
└── JavaScript Minification

Caching Strategy:
├── API Response Caching
├── Static Asset Caching
├── Browser Caching
└── Service Worker (Future)
```

### Backend Optimization
```
Database Optimization:
├── Query Optimization
├── Indexing Strategy
├── Connection Pooling
└── Caching Layer

API Optimization:
├── Async Processing
├── Request Batching
├── Response Compression
└── Rate Limiting

External API Optimization:
├── Request Caching
├── Rate Limit Handling
├── Retry Logic
└── Fallback Mechanisms
```

---

## 📋 Architecture Summary

This architecture provides:

✅ **Scalability**: Modular design with clear separation of concerns
✅ **Maintainability**: Well-organized code structure and documentation  
✅ **Performance**: Optimized for speed and efficiency
✅ **Security**: Proper authentication, validation, and error handling
✅ **User Experience**: Professional UI with smooth interactions
✅ **Extensibility**: Easy to add new features and components
✅ **Testability**: Comprehensive testing strategy
✅ **Deployment Ready**: Simple deployment configurations

The system is designed to handle real-world usage while maintaining clean code architecture and providing an excellent user experience.

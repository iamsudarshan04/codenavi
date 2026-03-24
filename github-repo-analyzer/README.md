# GitHub Repository Analyzer

A comprehensive AI-powered tool for analyzing GitHub repositories with comparison mode and intelligent chatbot.

## 🚀 Features

- **Single Repository Analysis**: Comprehensive analysis of any GitHub repository
- **Repository Comparison**: Side-by-side comparison of two repositories
- **AI Chatbot**: Ask questions about repositories using AI (OpenAI/Anthropic)
- **Health Score**: Circular progress indicators for repository health
- **Code Quality Analysis**: Detailed breakdown of code quality metrics
- **Tech Stack Detection**: Automatic detection and categorization of technologies
- **Risk Assessment**: AI-powered issue risk prediction
- **Export PDF**: Generate professional analysis reports

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │  External APIs  │
│   (React)       │◄──►│   (FastAPI)     │◄──►│  • GitHub API   │
│                 │    │                 │    │  • OpenAI API   │
│ • Dashboard     │    │ • Analysis      │    │  • Anthropic    │
│ • Comparison    │    │ • Comparison    │    │                 │
│ • Chatbot       │    │ • Chatbot       │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons

### Backend
- **FastAPI** - Modern Python web framework
- **Python 3.11** - Programming language
- **Requests** - HTTP client for GitHub API
- **Pandas & NumPy** - Data analysis
- **Scikit-learn** - Machine learning
- **OpenAI/Anthropic** - AI APIs

## 📋 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 16+
- npm or yarn

### 1. Clone and Setup
```bash
git clone <repository-url>
cd github-repo-analyzer
```

### 2. Backend Setup
```bash
cd backend
pip install -r ../requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Variables
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your API keys
# - GITHUB_TOKEN (optional, for higher rate limits)
# - OPENAI_API_KEY (for chatbot)
# - ANTHROPIC_API_KEY (alternative to OpenAI)
```

### 5. Run Applications

**Backend:**
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm start
```

Visit http://localhost:3000 to use the application.

## 🎯 Usage

### Single Repository Analysis
1. Enter a GitHub repository URL
2. Click "Analyze Repository"
3. View comprehensive dashboard with metrics

### Repository Comparison
1. Switch to "Compare Repositories" mode
2. Enter two GitHub repository URLs
3. Click "Compare Repositories"
4. View side-by-side comparison

### AI Chatbot
1. After analysis, click the floating chat button
2. Ask questions like:
   - "What does this repository do?"
   - "Is this well documented?"
   - "What should be improved?"
3. Get AI-powered responses

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables:
   - `REACT_APP_API_URL`: Your backend URL
3. Deploy automatically

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set environment variables:
   - `GITHUB_TOKEN`: GitHub API token
   - `OPENAI_API_KEY`: OpenAI API key
3. Deploy automatically

## 📊 Features in Detail

### Repository Analysis
- **Health Score**: Overall repository health (0-100)
- **Code Quality**: Comments, naming, function size analysis
- **Tech Stack**: Detected languages and frameworks
- **Complexity**: File-by-file complexity breakdown
- **Risk Prediction**: Issue risk assessment with confidence
- **AI Suggestions**: Improvement recommendations

### Comparison Mode
- **Side-by-side metrics**: Health, quality, stars, activity
- **Winner indicators**: Green/red highlighting
- **Overall winner**: Based on comprehensive analysis
- **Export to PDF**: Comparison reports

### AI Chatbot
- **Context-aware**: Uses repository analysis data
- **Multiple AI providers**: OpenAI GPT-3.5 or Anthropic Claude
- **Conversation history**: Maintains context
- **Suggested questions**: Quick-start prompts

## 🔧 Configuration

### Environment Variables
```bash
# Required for chatbot
OPENAI_API_KEY=sk-...          # OpenAI API key
ANTHROPIC_API_KEY=...          # Anthropic API key

# Optional
GITHUB_TOKEN=ghp_...           # GitHub token for higher limits
DATABASE_URL=sqlite:///...     # Database URL
DEBUG=false                    # Debug mode
```

### Frontend Settings
```bash
REACT_APP_API_URL=http://localhost:8000
REACT_APP_USE_MOCK_DATA=true   # Use mock data for development
REACT_APP_MOCK_DELAY=2000       # Mock API delay (ms)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

- **Issues**: Report bugs via GitHub Issues
- **Features**: Request features via GitHub Discussions
- **Questions**: Use the AI chatbot in the app!

## 🔮 Roadmap

- [ ] Real-time repository monitoring
- [ ] Team collaboration analysis
- [ ] Advanced ML models
- [ ] Mobile app
- [ ] Enterprise features

---

**Built with ❤️ using React, FastAPI, and AI**

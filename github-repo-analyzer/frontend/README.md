# GitHub Repository Analyzer - Frontend

A modern, professional React application for analyzing GitHub repositories with AI-powered insights.

## Features

- **Repository Analysis**: Comprehensive analysis of any GitHub repository
- **AI-Powered Insights**: NLP-generated summaries and recommendations
- **Interactive Dashboard**: Beautiful dark-themed UI with detailed metrics
- **Health Scoring**: Circular progress indicators for repository health
- **Code Quality Analysis**: Detailed breakdown of code quality metrics
- **Technology Stack Detection**: Automatic detection and categorization of technologies
- **Complexity Analysis**: File-by-file complexity breakdown with filtering
- **Risk Assessment**: AI-powered issue risk prediction
- **Export Functionality**: Export complete analysis as PDF report
- **Responsive Design**: Works seamlessly across all devices

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Recharts** - Data visualization library
- **Lucide React** - Beautiful icon library
- **React Circular Progressbar** - Circular progress indicators
- **jsPDF** - PDF generation
- **html2canvas** - Canvas rendering for PDF export

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

5. Start the development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## Configuration

### Environment Variables

Create a `.env` file in the frontend directory:

```bash
# API Configuration
REACT_APP_API_URL=http://localhost:8000

# Development Settings
REACT_APP_USE_MOCK_DATA=true
REACT_APP_MOCK_DELAY=2000

# Feature Flags
REACT_APP_ENABLE_EXPORT_PDF=true
REACT_APP_ENABLE_ADVANCED_ANALYTICS=false
```

### Development Mode

The app runs in mock data mode by default for development. To connect to a real backend:

1. Set `REACT_APP_USE_MOCK_DATA=false` in your `.env`
2. Ensure your backend API is running at the specified URL
3. The app will make real API calls to analyze repositories

## Components

### Main Components

- **Home**: Landing page with repository URL input
- **Dashboard**: Comprehensive analysis dashboard
- **RepoHeaderCard**: Repository information display
- **AISummaryCard**: AI-generated repository summary
- **HealthScoreCard**: Circular health score indicator
- **CodeQualityCard**: Code quality metrics breakdown
- **TechStackCard**: Technology stack visualization
- **ComplexityTable**: File complexity analysis table
- **IssueRiskCard**: Risk assessment and prediction
- **AISuggestionsCard**: AI-powered improvement suggestions

### Utility Components

- **API Service**: Centralized API communication
- **Mock Data Generator**: Development mock data
- **Export Functionality**: PDF export utilities

## Features in Detail

### Repository Analysis

Enter any GitHub repository URL to get:
- Basic repository information (stars, forks, description)
- AI-powered summary and insights
- Health score calculation
- Code quality metrics
- Technology stack detection
- File complexity analysis
- Risk assessment
- Improvement suggestions

### Dashboard Features

- **Real-time Data**: All metrics are calculated in real-time
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Dark Theme**: Professional dark theme optimized for long viewing sessions
- **Export to PDF**: Generate professional PDF reports

### Code Quality Metrics

- Comments coverage analysis
- Naming convention consistency
- Function size optimization
- Code duplication detection
- Test coverage measurement
- Complexity assessment

### Risk Analysis

- Issue risk prediction with confidence scores
- Contributing factor identification
- Risk mitigation recommendations
- Historical trend analysis

## Styling

The application uses Tailwind CSS with a custom dark theme:

- **Color Palette**: Professional dark theme with blue accent colors
- **Typography**: Clean, readable fonts optimized for code and text
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Animations**: Subtle animations and transitions for better UX

## Performance

- **Lazy Loading**: Components load as needed
- **Optimized Bundle**: Tree shaking and code splitting
- **Caching**: API responses are cached where appropriate
- **Mock Data**: Fast development with realistic mock data

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

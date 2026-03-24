import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import RepoComparison from './components/RepoComparison';
import AIChatbot from './components/AIChatbot';

function App() {
  const [analysisData, setAnalysisData] = useState(null);
  const [comparisonData, setComparisonData] = useState(null);

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
    setComparisonData(null);
  };

  const handleComparisonComplete = (data) => {
    setComparisonData(data);
    setAnalysisData(null);
  };

  const handleBackToHome = () => {
    setAnalysisData(null);
    setComparisonData(null);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={
              comparisonData ? 
              <RepoComparison comparisonData={comparisonData} onBack={handleBackToHome} /> :
              analysisData ? 
              <Dashboard analysisData={analysisData} onBack={handleBackToHome} /> :
              <Home 
                onAnalysisComplete={handleAnalysisComplete} 
                onComparisonComplete={handleComparisonComplete}
              />
            } 
          />
        </Routes>
        
        {/* AI Chatbot - only show when we have repository data */}
        {(analysisData || comparisonData) && (
          <AIChatbot repoData={analysisData || comparisonData.repo1?.analysis} />
        )}
      </div>
    </Router>
  );
}

export default App;

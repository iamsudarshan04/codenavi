import React, { useState } from 'react';
import { Search, Github, Loader2, GitCompare } from 'lucide-react';
import { analyzeRepository, compareRepositories } from '../services/api';

const Home = ({ onAnalysisComplete, onComparisonComplete }) => {
  const [mode, setMode] = useState('single'); // 'single' or 'compare'
  const [repoUrl, setRepoUrl] = useState('');
  const [repo1Url, setRepo1Url] = useState('');
  const [repo2Url, setRepo2Url] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSingleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!repoUrl.trim()) {
      setError('Please enter a GitHub repository URL');
      return;
    }

    // Validate GitHub URL
    const githubUrlPattern = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w-]+\/?$/;
    if (!githubUrlPattern.test(repoUrl.trim())) {
      setError('Please enter a valid GitHub repository URL');
      return;
    }

    setIsLoading(true);
    
    try {
      const analysisData = await analyzeRepository(repoUrl);
      onAnalysisComplete(analysisData);
    } catch (error) {
      setError(error.message || 'Failed to analyze repository. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompareSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!repo1Url.trim() || !repo2Url.trim()) {
      setError('Please enter both GitHub repository URLs');
      return;
    }

    // Validate GitHub URLs
    const githubUrlPattern = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w-]+\/?$/;
    if (!githubUrlPattern.test(repo1Url.trim()) || !githubUrlPattern.test(repo2Url.trim())) {
      setError('Please enter valid GitHub repository URLs');
      return;
    }

    if (repo1Url.trim() === repo2Url.trim()) {
      setError('Please enter different repositories for comparison');
      return;
    }

    setIsLoading(true);
    
    try {
      const comparisonData = await compareRepositories(repo1Url, repo2Url);
      onComparisonComplete(comparisonData);
    } catch (error) {
      setError(error.message || 'Failed to compare repositories. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (setter) => (e) => {
    setter(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-dark-surface rounded-full border border-dark-border">
              <Github className="w-12 h-12 text-accent" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-dark-text mb-4">
            GitHub Repository Analyzer
          </h1>
          <p className="text-xl text-dark-text-secondary max-w-lg mx-auto">
            Get comprehensive insights into any GitHub repository with AI-powered analysis
          </p>
        </div>

        <div className="bg-dark-surface rounded-2xl border border-dark-border p-8 glow-effect">
          {/* Mode Selection */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-dark-bg rounded-lg p-1 flex">
              <button
                onClick={() => setMode('single')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  mode === 'single'
                    ? 'bg-accent text-white'
                    : 'text-dark-text-secondary hover:text-dark-text'
                }`}
              >
                Single Analysis
              </button>
              <button
                onClick={() => setMode('compare')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  mode === 'compare'
                    ? 'bg-accent text-white'
                    : 'text-dark-text-secondary hover:text-dark-text'
                }`}
              >
                Compare Repositories
              </button>
            </div>
          </div>

          {/* Single Analysis Form */}
          {mode === 'single' && (
            <form onSubmit={handleSingleSubmit} className="space-y-6">
              <div>
                <label htmlFor="repo-url" className="block text-sm font-medium text-dark-text mb-2">
                  Repository URL
                </label>
                <div className="relative">
                  <input
                    id="repo-url"
                    type="url"
                    value={repoUrl}
                    onChange={handleInputChange(setRepoUrl)}
                    placeholder="https://github.com/owner/repository"
                    className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent pr-12"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Github className="w-5 h-5 text-dark-text-secondary" />
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-3">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing Repository...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Analyze Repository</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Comparison Form */}
          {mode === 'compare' && (
            <form onSubmit={handleCompareSubmit} className="space-y-6">
              <div>
                <label htmlFor="repo1-url" className="block text-sm font-medium text-dark-text mb-2">
                  First Repository URL
                </label>
                <div className="relative">
                  <input
                    id="repo1-url"
                    type="url"
                    value={repo1Url}
                    onChange={handleInputChange(setRepo1Url)}
                    placeholder="https://github.com/owner/repository1"
                    className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent pr-12"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Github className="w-5 h-5 text-dark-text-secondary" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="flex items-center space-x-2 text-dark-text-secondary">
                  <GitCompare className="w-5 h-5" />
                  <span>VS</span>
                  <GitCompare className="w-5 h-5 rotate-180" />
                </div>
              </div>

              <div>
                <label htmlFor="repo2-url" className="block text-sm font-medium text-dark-text mb-2">
                  Second Repository URL
                </label>
                <div className="relative">
                  <input
                    id="repo2-url"
                    type="url"
                    value={repo2Url}
                    onChange={handleInputChange(setRepo2Url)}
                    placeholder="https://github.com/owner/repository2"
                    className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent pr-12"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Github className="w-5 h-5 text-dark-text-secondary" />
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-3">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Comparing Repositories...</span>
                  </>
                ) : (
                  <>
                    <GitCompare className="w-5 h-5" />
                    <span>Compare Repositories</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-dark-border">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-accent">AI-Powered</div>
                <div className="text-sm text-dark-text-secondary">Smart Analysis</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">Real-time</div>
                <div className="text-sm text-dark-text-secondary">Live Data</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">Comprehensive</div>
                <div className="text-sm text-dark-text-secondary">Full Reports</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

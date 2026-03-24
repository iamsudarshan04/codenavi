import React from 'react';
import { ArrowLeft, Download, Trophy, TrendingUp, Shield, Star, GitFork, Github } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const RepoComparison = ({ comparisonData, onBack }) => {
  const { repo1, repo2, comparison } = comparisonData;

  const getWinnerColor = (winner, currentRepo) => {
    if (winner === currentRepo) return 'text-green-400';
    return 'text-red-400';
  };

  const getWinnerBg = (winner, currentRepo) => {
    if (winner === currentRepo) return 'bg-green-500/20 border-green-500/30';
    return 'bg-red-500/20 border-red-500/30';
  };

  const renderComparisonRow = (title, repo1Value, repo2Value, winner, type = 'text') => {
    return (
      <div className="flex items-center justify-between py-3 border-b border-dark-border">
        <div className="text-sm font-medium text-dark-text w-32">{title}</div>
        <div className="flex items-center space-x-4 flex-1">
          <div className={`flex-1 text-center ${getWinnerColor(winner, 'repo1')}`}>
            {type === 'score' ? (
              <div className="flex items-center justify-center space-x-2">
                <CircularProgressbar
                  value={repo1Value}
                  text={`${repo1Value}`}
                  styles={buildStyles({
                    textSize: '20px',
                    pathColor: winner === 'repo1' ? '#10b981' : '#ef4444',
                    trailColor: '#334155',
                    textColor: winner === 'repo1' ? '#10b981' : '#ef4444',
                  })}
                  className="w-12 h-12"
                />
              </div>
            ) : (
              <div className="font-semibold">{repo1Value}</div>
            )}
          </div>
          <div className="text-dark-text-secondary">vs</div>
          <div className={`flex-1 text-center ${getWinnerColor(winner, 'repo2')}`}>
            {type === 'score' ? (
              <div className="flex items-center justify-center space-x-2">
                <CircularProgressbar
                  value={repo2Value}
                  text={`${repo2Value}`}
                  styles={buildStyles({
                    textSize: '20px',
                    pathColor: winner === 'repo2' ? '#10b981' : '#ef4444',
                    trailColor: '#334155',
                    textColor: winner === 'repo2' ? '#10b981' : '#ef4444',
                  })}
                  className="w-12 h-12"
                />
              </div>
            ) : (
              <div className="font-semibold">{repo2Value}</div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderRepoCard = (repo, repoNumber) => (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-accent/10 rounded-lg">
          <Github className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-dark-text">{repo.name}</h3>
          <p className="text-sm text-dark-text-secondary">by {repo.owner}</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-dark-text-secondary">Stars</span>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-dark-text">
              {repo.github_data.stargazers_count.toLocaleString()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-dark-text-secondary">Forks</span>
          <div className="flex items-center space-x-1">
            <GitFork className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-dark-text">
              {repo.github_data.forks_count.toLocaleString()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-dark-text-secondary">Language</span>
          <span className="text-sm font-medium text-dark-text">
            {repo.github_data.language || 'N/A'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-dark-text-secondary">Open Issues</span>
          <span className="text-sm font-medium text-dark-text">
            {repo.github_data.open_issues_count}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <div className="bg-dark-surface border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-dark-text-secondary hover:text-dark-text transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Analyzer</span>
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center space-x-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <h1 className="text-3xl font-bold text-dark-text">Repository Comparison</h1>
            <Trophy className="w-8 h-8 text-yellow-500" />
          </div>
          <p className="text-dark-text-secondary">
            Side-by-side analysis of two GitHub repositories
          </p>
        </div>

        {/* Repository Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderRepoCard(repo1, 'repo1')}
          {renderRepoCard(repo2, 'repo2')}
        </div>

        {/* Comparison Table */}
        <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-bold text-dark-text">Head-to-Head Comparison</h2>
          </div>

          <div className="space-y-1">
            {renderComparisonRow(
              'Health Score',
              comparison.health_score.repo1_score,
              comparison.health_score.repo2_score,
              comparison.health_score.winner,
              'score'
            )}
            
            {renderComparisonRow(
              'Code Quality',
              comparison.code_quality.repo1_score,
              comparison.code_quality.repo2_score,
              comparison.code_quality.winner,
              'score'
            )}
            
            {renderComparisonRow(
              'Stars',
              comparison.stars.repo1_count,
              comparison.stars.repo2_count,
              comparison.stars.winner,
              'text'
            )}
            
            {renderComparisonRow(
              'Risk Level',
              comparison.risk_level.repo1_risk,
              comparison.risk_level.repo2_risk,
              comparison.risk_level.winner,
              'text'
            )}
            
            {renderComparisonRow(
              'Last Updated',
              new Date(comparison.activity.repo1_updated).toLocaleDateString(),
              new Date(comparison.activity.repo2_updated).toLocaleDateString(),
              comparison.activity.winner,
              'text'
            )}
          </div>
        </div>

        {/* Winner Summary */}
        <div className="bg-gradient-to-r from-accent/10 to-purple-500/10 rounded-xl border border-accent/20 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <h2 className="text-xl font-bold text-dark-text">Overall Winner</h2>
          </div>
          
          <div className="text-center">
            <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-lg border ${
              comparison.health_score.winner === 'repo1' ? 
              'bg-green-500/20 border-green-500/30' : 
              'bg-green-500/20 border-green-500/30'
            }`}>
              <Trophy className="w-6 h-6 text-green-400" />
              <span className="text-lg font-bold text-green-400">
                {comparison.health_score.winner === 'repo1' ? repo1.name : repo2.name}
              </span>
            </div>
            
            <p className="text-dark-text-secondary mt-4">
              Based on comprehensive analysis across multiple metrics
            </p>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
            <h3 className="text-lg font-bold text-dark-text mb-4 flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>{repo1.name} Strengths</span>
            </h3>
            <div className="space-y-2">
              {Object.entries(comparison).map(([key, value]) => (
                value.winner === 'repo1' && (
                  <div key={key} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-dark-text capitalize">
                      {key.replace('_', ' ')}
                    </span>
                  </div>
                )
              ))}
            </div>
          </div>

          <div className="bg-dark-surface rounded-xl border border-dark-border p-6">
            <h3 className="text-lg font-bold text-dark-text mb-4 flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>{repo2.name} Strengths</span>
            </h3>
            <div className="space-y-2">
              {Object.entries(comparison).map(([key, value]) => (
                value.winner === 'repo2' && (
                  <div key={key} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-dark-text capitalize">
                      {key.replace('_', ' ')}
                    </span>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepoComparison;

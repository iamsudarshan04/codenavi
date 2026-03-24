import React from 'react';
import { Lightbulb, CheckCircle, Clock, Zap, Target, Code } from 'lucide-react';

const AISuggestionsCard = ({ suggestions }) => {
  const suggestionList = suggestions?.items || [
    {
      title: 'Improve Test Coverage',
      description: 'Increase test coverage from 65% to 80% by adding unit tests for core utilities',
      priority: 'high',
      category: 'testing',
      effort: 'medium',
      impact: 'high'
    },
    {
      title: 'Update Dependencies',
      description: 'Update 12 outdated dependencies to improve security and performance',
      priority: 'high',
      category: 'maintenance',
      effort: 'low',
      impact: 'medium'
    },
    {
      title: 'Add Code Documentation',
      description: 'Add JSDoc comments to public API functions for better developer experience',
      priority: 'medium',
      category: 'documentation',
      effort: 'medium',
      impact: 'medium'
    },
    {
      title: 'Optimize Bundle Size',
      description: 'Implement code splitting and tree shaking to reduce bundle size by ~30%',
      priority: 'medium',
      category: 'performance',
      effort: 'high',
      impact: 'high'
    },
    {
      title: 'Implement Error Boundaries',
      description: 'Add React error boundaries to improve error handling and user experience',
      priority: 'low',
      category: 'reliability',
      effort: 'low',
      impact: 'medium'
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'testing': return <CheckCircle className="w-4 h-4" />;
      case 'maintenance': return <Clock className="w-4 h-4" />;
      case 'documentation': return <Code className="w-4 h-4" />;
      case 'performance': return <Zap className="w-4 h-4" />;
      case 'reliability': return <Target className="w-4 h-4" />;
      default: return <Lightbulb className="w-4 h-4" />;
    }
  };

  const getEffortColor = (effort) => {
    switch (effort) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'low': return 'text-gray-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const categoryStats = suggestionList.reduce((acc, suggestion) => {
    acc[suggestion.category] = (acc[suggestion.category] || 0) + 1;
    return acc;
  }, {});

  const priorityStats = {
    high: suggestionList.filter(s => s.priority === 'high').length,
    medium: suggestionList.filter(s => s.priority === 'medium').length,
    low: suggestionList.filter(s => s.priority === 'low').length
  };

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-yellow-500/20 rounded-lg">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">AI Improvement Suggestions</h2>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-dark-bg rounded-lg p-4">
          <div className="text-sm text-dark-text-secondary mb-2">Priority Distribution</div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-red-400">High</span>
              <span className="text-xs text-dark-text">{priorityStats.high}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-yellow-400">Medium</span>
              <span className="text-xs text-dark-text">{priorityStats.medium}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-green-400">Low</span>
              <span className="text-xs text-dark-text">{priorityStats.low}</span>
            </div>
          </div>
        </div>

        <div className="bg-dark-bg rounded-lg p-4">
          <div className="text-sm text-dark-text-secondary mb-2">Categories</div>
          <div className="space-y-1">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-xs text-dark-text capitalize">{category}</span>
                <span className="text-xs text-dark-text">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-dark-text mb-3">Recommended Actions</h3>
        
        {suggestionList.map((suggestion, index) => (
          <div key={index} className="bg-dark-bg rounded-lg p-4 border border-dark-border hover:border-accent/50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                {getCategoryIcon(suggestion.category)}
                <h4 className="text-sm font-medium text-dark-text">{suggestion.title}</h4>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(suggestion.priority)}`}>
                {suggestion.priority}
              </span>
            </div>
            
            <p className="text-xs text-dark-text-secondary mb-3 leading-relaxed">
              {suggestion.description}
            </p>
            
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <span className="text-dark-text-secondary">Effort:</span>
                  <span className={`font-medium ${getEffortColor(suggestion.effort)}`}>
                    {suggestion.effort}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-dark-text-secondary">Impact:</span>
                  <span className={`font-medium ${getImpactColor(suggestion.impact)}`}>
                    {suggestion.impact}
                  </span>
                </div>
              </div>
              <span className="text-dark-text-secondary capitalize">
                {suggestion.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Plan */}
      {suggestions?.implementationPlan && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <h3 className="text-sm font-medium text-dark-text mb-3">Suggested Implementation Order</h3>
          <div className="space-y-2">
            {suggestions.implementationPlan.map((phase, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-xs text-accent font-medium">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="text-sm text-dark-text">{phase.title}</div>
                  <div className="text-xs text-dark-text-secondary">{phase.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Wins */}
      {suggestions?.quickWins && suggestions.quickWins.length > 0 && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="w-4 h-4 text-yellow-500" />
            <h3 className="text-sm font-medium text-dark-text">Quick Wins</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.quickWins.map((win, index) => (
              <span key={index} className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-xs text-yellow-400">
                {win}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AISuggestionsCard;

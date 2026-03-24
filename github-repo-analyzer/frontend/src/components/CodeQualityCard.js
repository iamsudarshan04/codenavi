import React from 'react';
import { Code, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

const CodeQualityCard = ({ codeQuality }) => {
  const overallScore = codeQuality?.overall || 78;
  const getQualityColor = (score) => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 60) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getQualityIcon = (score) => {
    if (score >= 80) return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (score >= 60) return <AlertCircle className="w-4 h-4 text-yellow-500" />;
    return <XCircle className="w-4 h-4 text-red-500" />;
  };

  const metrics = codeQuality?.metrics || [
    { name: 'Comments Coverage', score: 85, description: 'Well-documented code' },
    { name: 'Naming Convention', score: 92, description: 'Consistent naming patterns' },
    { name: 'Function Size', score: 70, description: 'Mostly optimal function lengths' },
    { name: 'Code Duplication', score: 88, description: 'Low duplication detected' },
    { name: 'Test Coverage', score: 65, description: 'Moderate test coverage' },
    { name: 'Complexity', score: 78, description: 'Manageable complexity levels' }
  ];

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Code className="w-6 h-6 text-blue-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">Code Quality Analysis</h2>
      </div>

      {/* Overall Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-dark-text-secondary">Overall Quality Score</span>
          <div className="flex items-center space-x-2">
            {getQualityIcon(overallScore)}
            <span className="text-lg font-semibold" style={{ color: getQualityColor(overallScore) }}>
              {overallScore}/100
            </span>
          </div>
        </div>
        <div className="w-full bg-dark-bg rounded-full h-3">
          <div
            className="h-3 rounded-full transition-all duration-500"
            style={{
              width: `${overallScore}%`,
              background: `linear-gradient(to right, ${getQualityColor(overallScore)}, ${getQualityColor(overallScore)}dd)`
            }}
          ></div>
        </div>
      </div>

      {/* Individual Metrics */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-dark-text mb-3">Detailed Metrics</h3>
        {metrics.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getQualityIcon(metric.score)}
                <span className="text-sm text-dark-text">{metric.name}</span>
              </div>
              <span className="text-sm text-dark-text-secondary">{metric.score}%</span>
            </div>
            <div className="w-full bg-dark-bg rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${metric.score}%`,
                  backgroundColor: getQualityColor(metric.score)
                }}
              ></div>
            </div>
            {metric.description && (
              <p className="text-xs text-dark-text-secondary ml-6">{metric.description}</p>
            )}
          </div>
        ))}
      </div>

      {/* Quality Summary */}
      {codeQuality?.summary && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <div className="bg-dark-bg rounded-lg p-4">
            <h4 className="text-sm font-medium text-dark-text mb-2">Quality Summary</h4>
            <p className="text-sm text-dark-text-secondary leading-relaxed">
              {codeQuality.summary}
            </p>
          </div>
        </div>
      )}

      {/* Recommendations */}
      {codeQuality?.recommendations && codeQuality.recommendations.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-dark-text mb-2">Key Recommendations</h4>
          <div className="space-y-2">
            {codeQuality.recommendations.slice(0, 3).map((rec, index) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0"></div>
                <p className="text-xs text-dark-text-secondary">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeQualityCard;

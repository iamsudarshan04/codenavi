import React from 'react';
import { AlertTriangle, Shield, TrendingDown, Info } from 'lucide-react';

const IssueRiskCard = ({ riskAnalysis }) => {
  const riskLevel = riskAnalysis?.riskLevel || 'medium';
  const confidence = riskAnalysis?.confidence || 78;
  
  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'low': return <Shield className="w-5 h-5" />;
      case 'medium': return <AlertTriangle className="w-5 h-5" />;
      case 'high': return <TrendingDown className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const factors = riskAnalysis?.factors || [
    { name: 'Outdated Dependencies', impact: 'high', description: 'Several dependencies have security vulnerabilities' },
    { name: 'Low Test Coverage', impact: 'medium', description: 'Test coverage below 60% increases risk of bugs' },
    { name: 'Code Complexity', impact: 'medium', description: 'High complexity in core modules may affect maintainability' },
    { name: 'Inactive Contributors', impact: 'low', description: 'Limited active contributors may slow development' }
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-red-500/20 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">Issue Risk Prediction</h2>
      </div>

      {/* Risk Level Badge */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg border ${getRiskColor(riskLevel)}`}>
            {getRiskIcon(riskLevel)}
            <span className="font-semibold capitalize">{riskLevel} Risk</span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm text-dark-text-secondary">Confidence</div>
          <div className="text-lg font-semibold text-dark-text">{confidence}%</div>
        </div>
      </div>

      {/* Risk Description */}
      <div className="mb-6 p-4 bg-dark-bg rounded-lg">
        <p className="text-sm text-dark-text-secondary leading-relaxed">
          {riskAnalysis?.summary || 
           `Based on the analysis of code quality, dependency health, and development patterns, 
            this repository shows ${riskLevel} risk potential for future issues. Regular maintenance 
            and monitoring are recommended.`}
        </p>
      </div>

      {/* Contributing Factors */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-dark-text mb-3">Top Contributing Factors</h3>
        
        {factors.map((factor, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 bg-dark-bg rounded-lg">
            <div className="flex-shrink-0 mt-1">
              <div className={`w-2 h-2 rounded-full ${
                factor.impact === 'high' ? 'bg-red-500' :
                factor.impact === 'medium' ? 'bg-yellow-500' :
                'bg-green-500'
              }`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-medium text-dark-text">{factor.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(factor.impact)}`}>
                  {factor.impact} impact
                </span>
              </div>
              <p className="text-xs text-dark-text-secondary leading-relaxed">
                {factor.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Metrics */}
      {riskAnalysis?.metrics && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <h3 className="text-sm font-medium text-dark-text mb-3">Risk Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(riskAnalysis.metrics).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-dark-text-secondary capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="text-sm font-medium text-dark-text">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {riskAnalysis?.recommendations && riskAnalysis.recommendations.length > 0 && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <h3 className="text-sm font-medium text-dark-text mb-3">Risk Mitigation</h3>
          <div className="space-y-2">
            {riskAnalysis.recommendations.slice(0, 3).map((rec, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-dark-text-secondary">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Last Updated */}
      <div className="mt-6 pt-4 border-t border-dark-border">
        <div className="flex items-center justify-between text-xs text-dark-text-secondary">
          <span>Last analyzed: {new Date(riskAnalysis?.lastAnalyzed || Date.now()).toLocaleDateString()}</span>
          <span>Model version: {riskAnalysis?.modelVersion || 'v2.1'}</span>
        </div>
      </div>
    </div>
  );
};

export default IssueRiskCard;

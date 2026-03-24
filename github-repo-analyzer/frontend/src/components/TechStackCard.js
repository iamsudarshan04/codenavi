import React from 'react';
import { Package, Code2, Database, Globe } from 'lucide-react';

const TechStackCard = ({ techStack }) => {
  const getIconForTech = (tech) => {
    const category = tech.category?.toLowerCase();
    if (category === 'language') return <Code2 className="w-4 h-4" />;
    if (category === 'framework') return <Package className="w-4 h-4" />;
    if (category === 'database') return <Database className="w-4 h-4" />;
    return <Globe className="w-4 h-4" />;
  };

  const getColorForCategory = (category) => {
    switch (category?.toLowerCase()) {
      case 'language': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'framework': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'database': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'tool': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const technologies = techStack?.technologies || [
    { name: 'React', category: 'framework', usage: 85 },
    { name: 'TypeScript', category: 'language', usage: 92 },
    { name: 'Node.js', category: 'framework', usage: 78 },
    { name: 'PostgreSQL', category: 'database', usage: 65 },
    { name: 'Docker', category: 'tool', usage: 45 },
    { name: 'Jest', category: 'tool', usage: 70 }
  ];

  const groupedTechs = technologies.reduce((acc, tech) => {
    const category = tech.category || 'other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(tech);
    return acc;
  }, {});

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-purple-500/20 rounded-lg">
          <Package className="w-6 h-6 text-purple-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">Technology Stack</h2>
      </div>

      {/* Primary Language */}
      {techStack?.primaryLanguage && (
        <div className="mb-6">
          <div className="text-sm text-dark-text-secondary mb-2">Primary Language</div>
          <div className="flex items-center space-x-3">
            <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <span className="text-blue-400 font-medium">{techStack.primaryLanguage}</span>
            </div>
            <span className="text-sm text-dark-text-secondary">
              {techStack.languagePercentage || 75}% of codebase
            </span>
          </div>
        </div>
      )}

      {/* Technology Categories */}
      <div className="space-y-6">
        {Object.entries(groupedTechs).map(([category, techs]) => (
          <div key={category}>
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-sm font-medium text-dark-text capitalize">
                {category === 'other' ? 'Other Technologies' : category + 's'}
              </span>
              <span className="text-xs text-dark-text-secondary">({techs.length})</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {techs.map((tech, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${getColorForCategory(tech.category)}`}
                >
                  {getIconForTech(tech)}
                  <div>
                    <span className="text-sm font-medium">{tech.name}</span>
                    {tech.usage && (
                      <span className="text-xs opacity-75 ml-1">({tech.usage}%)</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Stack Analysis */}
      {techStack?.analysis && (
        <div className="mt-6 pt-4 border-t border-dark-border">
          <div className="bg-dark-bg rounded-lg p-4">
            <h4 className="text-sm font-medium text-dark-text mb-2">Stack Analysis</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-text-secondary">Technology Diversity</span>
                <span className="text-sm font-medium text-dark-text">
                  {techStack.analysis.diversity || 'Moderate'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-text-secondary">Modern Stack Score</span>
                <span className="text-sm font-medium text-dark-text">
                  {techStack.analysis.modernity || 85}/100
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-dark-text-secondary">Community Adoption</span>
                <span className="text-sm font-medium text-dark-text">
                  {techStack.analysis.communityAdoption || 'High'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dependencies Summary */}
      {techStack?.dependencies && (
        <div className="mt-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-dark-text">
                {techStack.dependencies.total || 0}
              </div>
              <div className="text-xs text-dark-text-secondary">Total Dependencies</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-green-400">
                {techStack.dependencies.upToDate || 0}
              </div>
              <div className="text-xs text-dark-text-secondary">Up to Date</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-yellow-400">
                {techStack.dependencies.outdated || 0}
              </div>
              <div className="text-xs text-dark-text-secondary">Outdated</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechStackCard;

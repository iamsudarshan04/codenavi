import React, { useState } from 'react';
import { FileText, BarChart3, AlertTriangle, Search, Filter } from 'lucide-react';

const ComplexityTable = ({ complexity }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('complexity');
  const [filterCategory, setFilterCategory] = useState('all');

  const files = complexity?.files || [
    { name: 'src/components/App.js', lines: 245, complexity: 'medium', category: 'component' },
    { name: 'src/utils/api.js', lines: 89, complexity: 'low', category: 'utility' },
    { name: 'src/services/auth.js', lines: 156, complexity: 'medium', category: 'service' },
    { name: 'src/hooks/useData.js', lines: 67, complexity: 'low', category: 'hook' },
    { name: 'src/pages/Dashboard.js', lines: 312, complexity: 'high', category: 'page' },
    { name: 'src/config/index.js', lines: 45, complexity: 'low', category: 'config' },
    { name: 'src/store/reducer.js', lines: 198, complexity: 'medium', category: 'store' },
    { name: 'src/middleware/logger.js', lines: 78, complexity: 'low', category: 'middleware' }
  ];

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'low': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getComplexityIcon = (complexity) => {
    switch (complexity) {
      case 'low': return null;
      case 'medium': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <AlertTriangle className="w-4 h-4" />;
      default: return null;
    }
  };

  const getFileIcon = (category) => {
    switch (category) {
      case 'component': return '⚛️';
      case 'utility': return '🔧';
      case 'service': return '🌐';
      case 'hook': return '🪝';
      case 'page': return '📄';
      case 'config': return '⚙️';
      case 'store': return '🗄️';
      case 'middleware': return '🔌';
      default: return '📁';
    }
  };

  const categories = ['all', ...new Set(files.map(file => file.category))];

  const filteredAndSortedFiles = files
    .filter(file => {
      const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || file.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'lines':
          return b.lines - a.lines;
        case 'complexity':
          const complexityOrder = { high: 3, medium: 2, low: 1 };
          return complexityOrder[b.complexity] - complexityOrder[a.complexity];
        default:
          return 0;
      }
    });

  const complexityStats = {
    low: files.filter(f => f.complexity === 'low').length,
    medium: files.filter(f => f.complexity === 'medium').length,
    high: files.filter(f => f.complexity === 'high').length,
    total: files.length,
    avgLines: Math.round(files.reduce((acc, f) => acc + f.lines, 0) / files.length)
  };

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <BarChart3 className="w-6 h-6 text-orange-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">Code Complexity Analysis</h2>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="text-center">
          <div className="text-lg font-semibold text-dark-text">{complexityStats.total}</div>
          <div className="text-xs text-dark-text-secondary">Total Files</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-green-400">{complexityStats.low}</div>
          <div className="text-xs text-dark-text-secondary">Low Complexity</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-yellow-400">{complexityStats.medium}</div>
          <div className="text-xs text-dark-text-secondary">Medium Complexity</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-red-400">{complexityStats.high}</div>
          <div className="text-xs text-dark-text-secondary">High Complexity</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-dark-text">{complexityStats.avgLines}</div>
          <div className="text-xs text-dark-text-secondary">Avg Lines</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-text-secondary" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="complexity">Sort by Complexity</option>
          <option value="name">Sort by Name</option>
          <option value="lines">Sort by Lines</option>
        </select>
      </div>

      {/* Files Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-border">
              <th className="text-left py-3 px-4 text-sm font-medium text-dark-text-secondary">File</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-dark-text-secondary">Category</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-dark-text-secondary">Lines</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-dark-text-secondary">Complexity</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedFiles.map((file, index) => (
              <tr key={index} className="border-b border-dark-border hover:bg-dark-bg/50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getFileIcon(file.category)}</span>
                    <span className="text-sm text-dark-text font-mono">{file.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-xs text-dark-text-secondary capitalize">{file.category}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-dark-text">{file.lines}</span>
                </td>
                <td className="py-3 px-4">
                  <div className={`flex items-center space-x-2 px-2 py-1 rounded-full border ${getComplexityColor(file.complexity)}`}>
                    {getComplexityIcon(file.complexity)}
                    <span className="text-xs font-medium capitalize">{file.complexity}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSortedFiles.length === 0 && (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-dark-text-secondary mx-auto mb-2" />
          <p className="text-dark-text-secondary">No files found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default ComplexityTable;

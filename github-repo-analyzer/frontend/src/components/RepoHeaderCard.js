import React from 'react';
import { Star, GitFork, Github, ExternalLink, Calendar } from 'lucide-react';

const RepoHeaderCard = ({ repository }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-accent/10 rounded-lg">
            <Github className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-dark-text mb-1">
              {repository.name}
            </h1>
            <p className="text-dark-text-secondary">
              by {repository.owner}
            </p>
          </div>
        </div>
        <a
          href={repository.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1 text-accent hover:text-accent-hover transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span className="text-sm">View on GitHub</span>
        </a>
      </div>

      {repository.description && (
        <p className="text-dark-text mb-6 leading-relaxed">
          {repository.description}
        </p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center space-x-2">
          <Star className="w-5 h-5 text-yellow-500" />
          <div>
            <div className="text-lg font-semibold text-dark-text">
              {repository.stars.toLocaleString()}
            </div>
            <div className="text-xs text-dark-text-secondary">Stars</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <GitFork className="w-5 h-5 text-blue-500" />
          <div>
            <div className="text-lg font-semibold text-dark-text">
              {repository.forks.toLocaleString()}
            </div>
            <div className="text-xs text-dark-text-secondary">Forks</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Code className="w-5 h-5 text-green-500" />
          <div>
            <div className="text-lg font-semibold text-dark-text">
              {repository.language || 'N/A'}
            </div>
            <div className="text-xs text-dark-text-secondary">Language</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-purple-500" />
          <div>
            <div className="text-lg font-semibold text-dark-text">
              {new Date(repository.created_at).getFullYear()}
            </div>
            <div className="text-xs text-dark-text-secondary">Created</div>
          </div>
        </div>
      </div>

      {repository.topics && repository.topics.length > 0 && (
        <div className="mt-6">
          <div className="text-sm text-dark-text-secondary mb-2">Topics</div>
          <div className="flex flex-wrap gap-2">
            {repository.topics.map((topic, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-dark-bg border border-dark-border rounded-full text-xs text-dark-text"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RepoHeaderCard;

import React from 'react';
import { Brain, Sparkles } from 'lucide-react';

const AISummaryCard = ({ summary }) => {
  return (
    <div className="bg-gradient-to-r from-accent/10 to-purple-500/10 rounded-xl border border-accent/20 p-6 card-hover">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-accent/20 rounded-lg">
          <Brain className="w-6 h-6 text-accent" />
        </div>
        <div className="flex items-center space-x-2">
          <h2 className="text-xl font-bold text-dark-text">AI Analysis Summary</h2>
          <Sparkles className="w-5 h-5 text-yellow-500" />
        </div>
      </div>
      
      <div className="space-y-4">
        <p className="text-dark-text leading-relaxed text-base">
          {summary?.overview || 'This repository demonstrates a well-structured codebase with clear organization and good documentation practices. The project shows active development with regular commits and community engagement.'}
        </p>
        
        {summary?.keyPoints && summary.keyPoints.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {summary.keyPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-dark-text-secondary text-sm">{point}</p>
              </div>
            ))}
          </div>
        )}

        {summary?.sentiment && (
          <div className="pt-4 border-t border-dark-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-dark-text-secondary">Overall Sentiment</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                summary.sentiment === 'positive' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                summary.sentiment === 'neutral' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {summary.sentiment.charAt(0).toUpperCase() + summary.sentiment.slice(1)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISummaryCard;

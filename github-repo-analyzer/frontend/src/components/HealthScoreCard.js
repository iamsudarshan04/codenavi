import React from 'react';
import { Heart, TrendingUp, Activity } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';

const HealthScoreCard = ({ healthScore }) => {
  const score = healthScore?.overall || 75;
  const getHealthColor = (score) => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 60) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getHealthLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-dark-surface rounded-xl border border-dark-border p-6 card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-500/20 rounded-lg">
          <Heart className="w-6 h-6 text-green-500" />
        </div>
        <h2 className="text-xl font-bold text-dark-text">Repository Health Score</h2>
      </div>

      <div className="flex flex-col items-center">
        <div className="w-48 h-48 mb-6">
          <CircularProgressbar
            value={score}
            text={`${score}`}
            styles={buildStyles({
              textSize: '32px',
              fontWeight: 'bold',
              fill: '#e2e8f0',
              pathColor: getHealthColor(score),
              trailColor: '#334155',
              strokeLinecap: 'round',
            })}
          />
        </div>

        <div className="text-center mb-6">
          <div className={`text-lg font-semibold mb-2 ${
            score >= 80 ? 'text-green-400' :
            score >= 60 ? 'text-yellow-400' :
            'text-red-400'
          }`}>
            {getHealthLabel(score)}
          </div>
          <p className="text-dark-text-secondary text-sm">
            Overall repository health based on activity, maintenance, and community engagement
          </p>
        </div>

        {healthScore?.factors && (
          <div className="w-full space-y-3">
            {healthScore.factors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-dark-text-secondary" />
                  <span className="text-sm text-dark-text">{factor.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-dark-bg rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-accent to-accent-hover"
                      style={{ width: `${factor.score}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-dark-text-secondary w-10 text-right">
                    {factor.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {healthScore?.trend && (
          <div className="mt-6 pt-4 border-t border-dark-border w-full">
            <div className="flex items-center justify-center space-x-2">
              <TrendingUp className={`w-4 h-4 ${
                healthScore.trend === 'improving' ? 'text-green-500' :
                healthScore.trend === 'declining' ? 'text-red-500' :
                'text-yellow-500'
              }`} />
              <span className="text-sm text-dark-text-secondary">
                {healthScore.trend === 'improving' ? 'Improving trend' :
                 healthScore.trend === 'declining' ? 'Declining trend' :
                 'Stable trend'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthScoreCard;

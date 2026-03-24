import React from 'react';

const RepoCard = ({ repository }) => {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold">{repository.name}</h3>
      <p className="text-gray-600 text-sm mb-2">{repository.description}</p>
      <div className="flex justify-between text-sm text-gray-500">
        <span>⭐ {repository.stars}</span>
        <span>🍴 {repository.forks}</span>
        <span>📝 {repository.language}</span>
      </div>
    </div>
  );
};

export default RepoCard;

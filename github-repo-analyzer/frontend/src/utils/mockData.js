// Mock data generator for development and testing
export const generateMockAnalysisData = (repoName = 'react', owner = 'facebook') => ({
  repository: {
    name: repoName,
    owner: owner,
    url: `https://github.com/${owner}/${repoName}`,
    description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces.',
    language: 'JavaScript',
    stars: 215000,
    forks: 43000,
    created_at: '2013-05-29T23:31:56Z',
    updated_at: '2024-03-24T10:15:30Z',
    topics: ['react', 'javascript', 'library', 'ui', 'frontend', 'jsx'],
    open_issues: 1250,
    watchers: 6800,
    size: 95420
  },
  
  aiSummary: {
    overview: 'This is a well-maintained, highly popular open-source project with excellent community engagement and professional development practices. The repository demonstrates strong code organization, comprehensive documentation, and active contribution patterns.',
    keyPoints: [
      'Excellent documentation and contribution guidelines',
      'Strong community involvement with regular contributions',
      'Well-structured codebase with clear separation of concerns',
      'Comprehensive test coverage and CI/CD pipeline',
      'Active issue management and responsive maintainers'
    ],
    sentiment: 'positive'
  },

  healthScore: {
    overall: 92,
    trend: 'improving',
    factors: [
      { name: 'Activity Level', score: 95 },
      { name: 'Community Engagement', score: 88 },
      { name: 'Code Quality', score: 91 },
      { name: 'Documentation', score: 94 },
      { name: 'Maintenance', score: 89 }
    ]
  },

  codeQuality: {
    overall: 87,
    summary: 'The codebase demonstrates high quality standards with consistent patterns, good test coverage, and comprehensive documentation. Areas for improvement include reducing complexity in some core modules and increasing edge case coverage.',
    metrics: [
      { name: 'Comments Coverage', score: 85, description: 'Well-documented code with clear API documentation' },
      { name: 'Naming Convention', score: 92, description: 'Consistent and descriptive naming patterns throughout' },
      { name: 'Function Size', score: 78, description: 'Most functions are well-sized, some could be refactored' },
      { name: 'Code Duplication', score: 88, description: 'Low duplication with good abstraction practices' },
      { name: 'Test Coverage', score: 82, description: 'Strong test coverage for critical components' },
      { name: 'Complexity', score: 85, description: 'Manageable complexity with good modularization' }
    ],
    recommendations: [
      'Consider breaking down complex functions in core modules',
      'Increase test coverage for edge cases in utility functions',
      'Add more integration tests for component interactions'
    ]
  },

  techStack: {
    primaryLanguage: 'JavaScript',
    languagePercentage: 78,
    technologies: [
      { name: 'React', category: 'framework', usage: 95 },
      { name: 'TypeScript', category: 'language', usage: 65 },
      { name: 'Jest', category: 'tool', usage: 90 },
      { name: 'Rollup', category: 'tool', usage: 85 },
      { name: 'ESLint', category: 'tool', usage: 95 },
      { name: 'Prettier', category: 'tool', usage: 88 },
      { name: 'Flow', category: 'tool', usage: 45 },
      { name: 'Yarn', category: 'tool', usage: 92 }
    ],
    analysis: {
      diversity: 'moderate',
      modernity: 90,
      communityAdoption: 'very-high'
    },
    dependencies: {
      total: 42,
      upToDate: 38,
      outdated: 4
    }
  },

  complexity: {
    files: [
      { name: 'packages/react/src/React.js', lines: 345, complexity: 'high', category: 'core' },
      { name: 'packages/react-dom/src/ReactDOM.js', lines: 289, complexity: 'high', category: 'core' },
      { name: 'packages/react/src/ReactElement.js', lines: 156, complexity: 'medium', category: 'utility' },
      { name: 'packages/shared/src/ReactTypes.js', lines: 89, complexity: 'low', category: 'types' },
      { name: 'packages/react/src/hooks/useState.js', lines: 67, complexity: 'low', category: 'hook' },
      { name: 'packages/react/src/hooks/useEffect.js', lines: 98, complexity: 'medium', category: 'hook' },
      { name: 'packages/react-reconciler/src/ReactFiber.js', lines: 412, complexity: 'high', category: 'core' },
      { name: 'packages/scheduler/src/Scheduler.js', lines: 234, complexity: 'medium', category: 'utility' },
      { name: 'packages/shared/src/utils.js', lines: 145, complexity: 'medium', category: 'utility' },
      { name: 'packages/react/src/Component.js', lines: 178, complexity: 'medium', category: 'component' }
    ]
  },

  riskAnalysis: {
    riskLevel: 'low',
    confidence: 91,
    summary: 'This repository demonstrates very low risk for future issues due to strong maintenance practices, comprehensive testing, and active community support.',
    factors: [
      { name: 'Outdated Dependencies', impact: 'low', description: 'Most dependencies are up to date with only minor version gaps' },
      { name: 'Test Coverage', impact: 'low', description: 'Strong test coverage reduces risk of regressions' },
      { name: 'Code Complexity', impact: 'medium', description: 'Some core modules have high complexity but are well-maintained' },
      { name: 'Community Activity', impact: 'low', description: 'Very active community ensures quick issue resolution' }
    ],
    metrics: {
      'securityScore': 92,
      'maintainabilityIndex': 88,
      'technicalDebt': 'low',
      'bugDensity': 0.8
    },
    recommendations: [
      'Continue regular dependency updates',
      'Monitor complexity in core modules',
      'Maintain current testing standards'
    ],
    lastAnalyzed: new Date().toISOString(),
    modelVersion: 'v2.1'
  },

  suggestions: {
    items: [
      {
        title: 'Optimize Bundle Size',
        description: 'Implement more aggressive tree shaking to reduce bundle size by 15-20%',
        priority: 'medium',
        category: 'performance',
        effort: 'medium',
        impact: 'high'
      },
      {
        title: 'Enhanced Type Safety',
        description: 'Increase TypeScript usage from 65% to 85% across the codebase',
        priority: 'medium',
        category: 'quality',
        effort: 'high',
        impact: 'high'
      },
      {
        title: 'Improve Documentation',
        description: 'Add more examples and use cases to the official documentation',
        priority: 'low',
        category: 'documentation',
        effort: 'low',
        impact: 'medium'
      },
      {
        title: 'Performance Monitoring',
        description: 'Add runtime performance monitoring to detect regressions early',
        priority: 'low',
        category: 'monitoring',
        effort: 'low',
        impact: 'medium'
      }
    ],
    implementationPlan: [
      { title: 'Phase 1: Dependency Updates', description: 'Update remaining outdated dependencies' },
      { title: 'Phase 2: Performance Optimization', description: 'Implement bundle optimization strategies' },
      { title: 'Phase 3: Type Safety Enhancement', description: 'Gradually increase TypeScript adoption' }
    ],
    quickWins: [
      'Update ESLint configuration',
      'Add more integration tests',
      'Improve error messages'
    ]
  }
});

export const generateMockComparisonData = (repo1Url, repo2Url) => {
  const extractRepoInfo = (url) => {
    const parts = url.trim().replace(/\/$/, '').split('/');
    return { owner: parts[parts.length - 2], name: parts[parts.length - 1] };
  };

  const repo1Info = extractRepoInfo(repo1Url);
  const repo2Info = extractRepoInfo(repo2Url);

  const repo1Data = generateMockAnalysisData(repo1Info.name, repo1Info.owner);
  const repo2Data = generateMockAnalysisData(repo2Info.name, repo2Info.owner);

  return {
    repo1: {
      url: repo1Url,
      name: repo1Data.repository.name,
      owner: repo1Data.repository.owner,
      analysis: repo1Data,
      github_data: repo1Data.repository
    },
    repo2: {
      url: repo2Url,
      name: repo2Data.repository.name,
      owner: repo2Data.repository.owner,
      analysis: repo2Data,
      github_data: repo2Data.repository
    },
    comparison: {
      health_score: {
        winner: Math.random() > 0.5 ? 'repo1' : 'repo2',
        repo1_score: repo1Data.healthScore.overall,
        repo2_score: repo2Data.healthScore.overall
      },
      code_quality: {
        winner: Math.random() > 0.5 ? 'repo1' : 'repo2',
        repo1_score: repo1Data.codeQuality.overall,
        repo2_score: repo2Data.codeQuality.overall
      },
      stars: {
        winner: repo1Data.repository.stars > repo2Data.repository.stars ? 'repo1' : 'repo2',
        repo1_count: repo1Data.repository.stars,
        repo2_count: repo2Data.repository.stars
      },
      activity: {
        winner: Math.random() > 0.5 ? 'repo1' : 'repo2',
        repo1_updated: repo1Data.repository.updated_at,
        repo2_updated: repo2Data.repository.updated_at
      },
      risk_level: {
        winner: repo1Data.riskAnalysis.riskLevel === 'high' ? 'repo2' : 'repo1',
        repo1_risk: repo1Data.riskAnalysis.riskLevel,
        repo2_risk: repo2Data.riskAnalysis.riskLevel
      }
    }
  };
};

export const generateMockChatResponse = (question, repoData) => {
  const responses = {
    'what does': `This repository is ${repoData.repository.description || 'a software project'} that appears to be well-maintained with ${repoData.repository.stars.toLocaleString()} stars and ${repoData.repository.forks.toLocaleString()} forks. It primarily uses ${repoData.repository.language || 'unknown programming language'}.`,
    'well documented': `Based on the analysis, this repository has ${repoData.codeQuality.overall > 80 ? 'excellent' : 'good'} documentation practices. The code comments coverage is ${repoData.codeQuality.metrics.find(m => m.name === 'Comments Coverage')?.score || 75}%, which indicates ${repoData.codeQuality.overall > 80 ? 'strong' : 'adequate'} documentation standards.`,
    'what should be improved': `Based on the analysis, here are the top improvement areas:\n\n1. ${repoData.suggestions.items[0]?.title || 'Code optimization'}\n2. ${repoData.suggestions.items[1]?.title || 'Testing coverage'}\n3. ${repoData.suggestions.items[2]?.title || 'Documentation enhancement'}\n\nThe repository has a health score of ${repoData.healthScore.overall}/100, so there's room for improvement in several areas.`,
    'code quality': `The code quality score is ${repoData.codeQuality.overall}/100, which is ${repoData.codeQuality.overall > 80 ? 'excellent' : repoData.codeQuality.overall > 60 ? 'good' : 'needs improvement'}. Key metrics include:\n\n• Comments coverage: ${repoData.codeQuality.metrics.find(m => m.name === 'Comments Coverage')?.score || 75}%\n• Naming convention: ${repoData.codeQuality.metrics.find(m => m.name === 'Naming Convention')?.score || 85}%\n• Test coverage: ${repoData.codeQuality.metrics.find(m => m.name === 'Test Coverage')?.score || 70}%`,
    'technologies': `This repository uses the following technologies:\n\n• Primary language: ${repoData.techStack.primaryLanguage}\n• Main frameworks: ${repoData.techStack.technologies.filter(t => t.category === 'framework').map(t => t.name).join(', ')}\n• Tools: ${repoData.techStack.technologies.filter(t => t.category === 'tool').map(t => t.name).join(', ')}\n\nThe tech stack appears to be modern and well-maintained.`,
    'actively maintained': `Yes, this repository appears to be ${repoData.healthScore.trend === 'improving' ? 'very actively' : 'actively'} maintained. It has ${repoData.repository.open_issues} open issues and was last updated on ${new Date(repoData.repository.updated_at).toLocaleDateString()}. The health score trend is ${repoData.healthScore.trend}, indicating ${repoData.healthScore.trend === 'improving' ? 'strong' : 'steady'} maintenance.`
  };

  // Find matching response based on keywords
  const lowercaseQuestion = question.toLowerCase();
  let response = "That's a great question! Based on my analysis of this repository, I can see it's a well-structured project with good development practices. The repository has a health score of " + repoData.healthScore.overall + "/100 and uses modern technologies. Is there something specific about the repository you'd like to know more about?";

  for (const [key, value] of Object.entries(responses)) {
    if (lowercaseQuestion.includes(key)) {
      response = value;
      break;
    }
  }

  return {
    answer: response,
    conversation_history: []
  };
};

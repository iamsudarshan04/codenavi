import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    if (error.response?.status === 429) {
      throw new Error('Rate limit exceeded. Please try again later.');
    } else if (error.response?.status === 404) {
      throw new Error('Repository not found or is private.');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    }
    throw error;
  }
);

export const analyzeRepository = async (repoUrl) => {
  try {
    // Extract owner and repo from URL
    const urlParts = repoUrl.trim().replace(/\/$/, '').split('/');
    const owner = urlParts[urlParts.length - 2];
    const repo = urlParts[urlParts.length - 1];
    
    if (!owner || !repo) {
      throw new Error('Invalid GitHub URL format');
    }

    // For development, use mock data. In production, uncomment the API call below
    const { generateMockAnalysisData } = await import('../utils/mockData');
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return generateMockAnalysisData(repo, owner);

    // Production API call:
    // const response = await api.get(`/api/repos/${owner}/${repo}`);
    // return response.data;
  } catch (error) {
    throw error;
  }
};

export const compareRepositories = async (repo1Url, repo2Url) => {
  try {
    // For development, use mock data. In production, uncomment the API call below
    const { generateMockComparisonData } = await import('../utils/mockData');
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    return generateMockComparisonData(repo1Url, repo2Url);

    // Production API call:
    // const response = await api.post('/api/compare', {
    //   repo1_url: repo1Url,
    //   repo2_url: repo2Url
    // });
    // return response.data;
  } catch (error) {
    throw error;
  }
};

export const chatAboutRepository = async (request) => {
  try {
    // For development, use mock data. In production, uncomment the API call below
    const { generateMockChatResponse } = await import('../utils/mockData');
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return generateMockChatResponse(request.question, request.repo_data);

    // Production API call:
    // const response = await api.post('/api/chat', request);
    // return response.data;
  } catch (error) {
    throw error;
  }
};

export const searchRepositories = async (query, limit = 10) => {
  try {
    const response = await api.get('/api/repos/search', {
      params: { query, limit }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;

import api from './api';

export const aiService = {
  analyzeExpense: async (expenseData) => {
    const response = await api.post('/ai/analyze-expense', expenseData);
    return response.data;
  },

  getInsights: async () => {
    const response = await api.get('/ai/insights');
    return response.data;
  }
};

export default aiService;

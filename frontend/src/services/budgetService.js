import api from './api';

export const budgetService = {
  getBudgets: async () => {
    const response = await api.get('/budgets');
    return response.data;
  },

  getBudgetsByMonth: async (month) => {
    const response = await api.get(`/budgets/month/${month}`);
    return response.data;
  },

  createBudget: async (budgetData) => {
    const response = await api.post('/budgets', budgetData);
    return response.data;
  },

  updateBudget: async (id, budgetData) => {
    const response = await api.put(`/budgets/${id}`, budgetData);
    return response.data;
  },

  deleteBudget: async (id) => {
    const response = await api.delete(`/budgets/${id}`);
    return response.data;
  }
};

export default budgetService;

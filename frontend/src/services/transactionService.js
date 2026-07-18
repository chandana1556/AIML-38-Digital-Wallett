import api from './api';

export const transactionService = {
  sendMoney: async (transactionData) => {
    const response = await api.post('/transactions/send-money', transactionData);
    return response.data;
  },

  addMoney: async (paymentData) => {
    const response = await api.post('/transactions/add-money', paymentData);
    return response.data;
  },

  getTransactions: async (page = 0, size = 20) => {
    const response = await api.get('/transactions', { params: { page, size } });
    return response.data;
  },

  searchTransactions: async (keyword, page = 0, size = 20) => {
    const response = await api.get('/transactions/search', { params: { keyword, page, size } });
    return response.data;
  }
};

export default transactionService;

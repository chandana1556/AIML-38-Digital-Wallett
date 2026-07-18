import api from './api';

export const walletService = {
  getBalance: async () => {
    const response = await api.get('/wallet/balance');
    return response.data;
  },

  getWalletDetails: async () => {
    const response = await api.get('/wallet/details');
    return response.data;
  }
};

export default walletService;

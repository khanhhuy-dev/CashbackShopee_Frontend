import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import authStore from '../store/authStore';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://cashbackshopee.onrender.com/api/v1';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = authStore.getState().token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // Handle 401 - Token expired
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = authStore.getState().refreshToken;
            if (!refreshToken) {
              authStore.getState().logout();
              window.location.href = '/login';
              return Promise.reject(error);
            }

            const response = await axios.post(`${API_URL}/auth/refresh-token`, {
              refreshToken,
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data.data;
            authStore.getState().setTokens(accessToken, newRefreshToken);

            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            authStore.getState().logout();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  register(email: string, password: string, fullName: string) {
    return this.client.post('/auth/register', {
      email,
      password,
      fullName,
    });
  }

  login(email: string, password: string) {
    return this.client.post('/auth/login', {
      email,
      password,
    });
  }

  verifyToken() {
    return this.client.get('/auth/verify');
  }

  // User endpoints
  getProfile() {
    return this.client.get('/user/profile');
  }

  updateProfile(data: { fullName?: string; phone?: string; address?: string; avatarUrl?: string }) {
    return this.client.put('/user/profile', data);
  }

  updateBankInfo(data: { bankName: string; bankAccount: string; bankOwner: string }) {
    return this.client.put('/user/bank', data);
  }

  changePassword(data: { currentPassword: string; newPassword: string }) {
    return this.client.post('/user/change-password', data);
  }

  getUserStats() {
    return this.client.get('/user/stats');
  }

  // Affiliate endpoints
  convertLink(shopeeUrl: string) {
    return this.client.post('/affiliate/convert-link', {
      originalLink: shopeeUrl,
    });
  }

  getClickHistory(page = 1, limit = 20) {
    return this.client.get('/affiliate/click-history', {
      params: { page, limit },
    });
  }

  trackClick(orderId: string) {
    return this.client.post('/affiliate/track-click', {
      orderId,
    });
  }

  // Orders endpoints (will be added)
  getOrders(page = 1, limit = 10) {
    return this.client.get('/orders', {
      params: { page, limit },
    });
  }

  getOrderById(orderId: string) {
    return this.client.get(`/orders/${orderId}`);
  }

  // Cashback endpoints
  getBalance() {
    return this.client.get('/cashback/balance');
  }

  getCashbackTransactions(page = 1, limit = 10) {
    return this.client.get('/cashback/transactions', {
      params: { page, limit },
    });
  }

  getCashbackStats() {
    return this.client.get('/cashback/stats');
  }

  // Withdrawal endpoints
  createWithdrawal(data: { amount: number; bankName: string; bankAccount: string; bankOwner: string; paymentMethod?: string }) {
    return this.client.post('/cashback/withdraw', data);
  }

  getWithdrawals(page = 1, limit = 10, status?: string) {
    return this.client.get('/cashback/withdrawals', {
      params: { page, limit, status },
    });
  }

  getWithdrawalById(id: string) {
    return this.client.get(`/cashback/withdrawals/${id}`);
  }
}

export default new ApiClient();

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://cashbackshopee.onrender.com/api/v1';

// Axios instance with auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    Authorization: `Bearer ${token}`,
  };
};

// Dashboard Stats
export interface DashboardStats {
  users: {
    total: number;
    active: number;
    newToday: number;
  };
  orders: {
    total: number;
    delivered: number;
    pending: number;
    revenue: number;
  };
  withdrawals: {
    total: number;
    pending: number;
    approved: number;
    paid: number;
    totalAmount: number;
    pendingAmount: number;
  };
  cashback: {
    total: number;
    pending: number;
    approved: number;
  };
  recentOrders: Array<{
    _id: string;
    userId: {
      _id: string;
      fullName: string;
      email: string;
    };
    shopeeOrderId?: string;
    commission: number;
    orderValue: number;
    status: string;
    createdAt: string;
  }>;
  recentWithdrawals: Array<{
    _id: string;
    userId: {
      _id: string;
      fullName: string;
      email: string;
    };
    amount: number;
    status: string;
    createdAt: string;
  }>;
}

export const getDashboardStats = async (params?: {
  startDate?: string;
  endDate?: string;
}): Promise<DashboardStats> => {
  const response = await axios.get(`${API_URL}/admin/dashboard`, {
    headers: getAuthHeaders(),
    params,
  });
  return response.data.data;
};

// Users Management
export interface User {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  affiliateCode: string;
  referralCode?: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  wallet?: {
    balance: number;
    pendingBalance: number;
  };
}

export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const getUsers = async (params?: {
  page?: number;
  limit?: number;
  status?: string;
  role?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
}): Promise<UsersResponse> => {
  const response = await axios.get(`${API_URL}/admin/users`, {
    headers: getAuthHeaders(),
    params,
  });
  return response.data.data;
};

export interface UserDetail {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  affiliateCode: string;
  referralCode?: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  wallet: {
    balance: number;
    pendingBalance: number;
    totalEarned: number;
  };
  stats: {
    orders: {
      total: number;
      delivered: number;
      pending: number;
    };
    withdrawals: {
      total: number;
      pending: number;
      paid: number;
    };
    referrals: number;
  };
}

export const getUserById = async (id: string): Promise<UserDetail> => {
  const response = await axios.get(`${API_URL}/admin/users/${id}`, {
    headers: getAuthHeaders(),
  });
  
  // Backend returns { user, wallet, stats }, flatten it
  const { user, wallet, stats } = response.data.data;
  return {
    ...user,
    wallet,
    stats,
  } as UserDetail;
};

export const updateUserStatus = async (
  id: string,
  status: 'active' | 'inactive' | 'suspended'
): Promise<User> => {
  const response = await axios.patch(
    `${API_URL}/admin/users/${id}/status`,
    { status },
    { headers: getAuthHeaders() }
  );
  return response.data.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/admin/users/${id}`, {
    headers: getAuthHeaders(),
  });
};

// Charts Data
export interface ChartDataPoint {
  date: string;
  count?: number;
  revenue?: number;
  commission?: number;
  orderValue?: number;
  orderCount?: number;
}

export const getChartData = async (
  type: 'orders' | 'revenue' | 'users',
  days: number = 30
): Promise<ChartDataPoint[]> => {
  const response = await axios.get(`${API_URL}/admin/charts/${type}`, {
    headers: getAuthHeaders(),
    params: { days },
  });
  return response.data.data;
};

// CSV Import
export interface ImportStats {
  totalRows: number;
  matched: number;
  created: number;
  failed: number;
  failedRows: Array<{
    row: number;
    error: string;
  }>;
}

export const importShopeeCSV = async (file: File): Promise<ImportStats> => {
  const formData = new FormData();
  formData.append('csv', file);

  const response = await axios.post(`${API_URL}/admin/import/shopee`, formData, {
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data.data;
};

export const getImportStats = async (): Promise<{
  totalImports: number;
  lastImport?: {
    createdAt: string;
    stats: ImportStats;
  };
}> => {
  const response = await axios.get(`${API_URL}/admin/import/stats`, {
    headers: getAuthHeaders(),
  });
  return response.data.data;
};

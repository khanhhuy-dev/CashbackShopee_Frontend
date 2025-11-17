// User types
export interface User {
  _id?: string;
  id?: string;
  email: string;
  fullName: string;
  phone?: string;
  address?: string;
  bankName?: string;
  bankAccount?: string;
  bankAccountName?: string;
  status: 'active' | 'inactive' | 'suspended';
  emailVerified: boolean;
  affiliateCode: string;
  totalEarned: number;
  totalWithdrawn: number;
  totalClicks: number;
  role?: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Order types
export interface Order {
  id: number;
  shopeeOrderId: string;
  productName: string;
  totalAmount: number;
  commission: number;
  cashbackAmount: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  cashbackStatus: 'pending' | 'calculated' | 'approved' | 'paid';
  clickedAt: string;
  deliveredAt?: string;
  createdAt: string;
}

// Wallet types
export interface Wallet {
  id: number;
  userId: number;
  balance: number;
  pendingBalance: number;
  totalEarned: number;
  totalWithdrawn: number;
  currency: string;
  updatedAt: string;
}

// Cashback transaction types
export interface CashbackTransaction {
  id: number;
  userId: number;
  orderId?: number;
  amount: number;
  status: 'pending' | 'approved' | 'processing' | 'paid' | 'failed';
  transactionType: 'cashback' | 'bonus' | 'refund';
  description?: string;
  approvedAt?: string;
  paidAt?: string;
  createdAt: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  code?: string;
  data?: T;
  timestamp?: string;
}

// Pagination types
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

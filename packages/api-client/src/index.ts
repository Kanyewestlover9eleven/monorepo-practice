/**
 * Shared API Client Package
 * Used by all frontend MFE modules
 */

import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

// Service endpoints configuration
export const SERVICE_ENDPOINTS = {
  // Auth services (mfe-auth)
  auth: 'http://localhost:4001',
  user: 'http://localhost:4002',
  session: 'http://localhost:4003',
  permissions: 'http://localhost:4004',

  // Dashboard services (mfe-dashboard)
  dashboard: 'http://localhost:4005',
  widgets: 'http://localhost:4006',
  notifications: 'http://localhost:4007',

  // Inventory services (mfe-inventory)
  inventory: 'http://localhost:4008',
  warehouse: 'http://localhost:4009',
  stock: 'http://localhost:4010',
  suppliers: 'http://localhost:4011',

  // Orders services (mfe-orders)
  orders: 'http://localhost:4012',
  payments: 'http://localhost:4013',
  shipping: 'http://localhost:4014',
  returns: 'http://localhost:4015',

  // Analytics services (mfe-analytics)
  analytics: 'http://localhost:4016',
  reports: 'http://localhost:4017',
  metrics: 'http://localhost:4018',
  exports: 'http://localhost:4019'
};

// Create API client for a specific service
export const createApiClient = (
  serviceName: keyof typeof SERVICE_ENDPOINTS
): AxiosInstance => {
  const baseURL = SERVICE_ENDPOINTS[serviceName];

  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Request interceptor for auth token
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Response interceptor for error handling
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Handle unauthorized
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

// Pre-configured clients for each service
export const authApi = createApiClient('auth');
export const userApi = createApiClient('user');
export const ordersApi = createApiClient('orders');
export const inventoryApi = createApiClient('inventory');
export const analyticsApi = createApiClient('analytics');

// Generic request helper
export async function apiRequest<T>(
  client: AxiosInstance,
  config: AxiosRequestConfig
): Promise<T> {
  const response = await client.request<T>(config);
  return response.data;
}

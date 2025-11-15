import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { env } from '../config';

// API Error types
export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Request options type
interface RequestOptions {
  params?: Record<string, string | number | boolean>;
  timeout?: number;
  headers?: Record<string, string>;
}

/**
 * Create axios instance with default config
 */
const axiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor - add auth token, logging, etc.
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // TODO: Add auth token if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - handle errors globally
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // If backend returns {data, message, status} format, unwrap it
    if (response.data && typeof response.data === 'object' && 'data' in response.data) {
      return { ...response, data: response.data.data };
    }
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error status
      const data = error.response.data as any;
      throw new ApiError(
        error.response.status,
        data?.message || `HTTP ${error.response.status}: ${error.response.statusText}`,
        data
      );
    } else if (error.code === 'ECONNABORTED') {
      // Timeout error
      throw new ApiError(408, 'Request timeout');
    } else if (error.request) {
      // Network error
      throw new ApiError(0, 'Network error: Unable to connect to server');
    } else {
      // Unknown error
      throw new ApiError(500, 'Unknown error occurred');
    }
  }
);

/**
 * Base API request function
 */
const request = async <T>(
  endpoint: string,
  options: RequestOptions & { method: string; data?: any } = { method: 'GET' }
): Promise<T> => {
  const { params, timeout, headers, method, data } = options;

  const config: AxiosRequestConfig = {
    method,
    url: endpoint,
    params,
    data,
    timeout,
    headers,
  };

  try {
    const response = await axiosInstance.request<T>(config);
    return response.data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Unknown error occurred');
  }
};

/**
 * API client with HTTP methods
 */
export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'GET' }),

  post: <T>(endpoint: string, body?: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: 'POST',
      data: body,
    }),

  put: <T>(endpoint: string, body?: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: 'PUT',
      data: body,
    }),

  patch: <T>(endpoint: string, body?: any, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      data: body,
    }),

  delete: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),
};

/**
 * Export axios instance for advanced usage
 */
export { axiosInstance };

/**
 * API health check
 */
export const checkApiHealth = async (): Promise<boolean> => {
  try {
    await api.get('/health');
    return true;
  } catch (error) {
    console.error('API health check failed:', error);
    return false;
  }
};

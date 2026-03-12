/**
 * Strapi API Client
 * Base URL and fetch utilities for Enkh Finance backend
 */

const API_URL = import.meta.env.VITE_STRAPI_URL || 'https://enkh-finance-backend-production.up.railway.app';
const API_BASE = `${API_URL}/api`;

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiError {
  data: null;
  error: {
    status: number;
    name: string;
    message: string;
    details?: unknown;
  };
}

/**
 * Generic fetch wrapper for Strapi API
 */
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    const error = data as StrapiError;
    throw new Error(error.error?.message || 'API request failed');
  }

  return data;
}

/**
 * Build query string from params object
 */
function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

/**
 * Parse Strapi decimal fields (returned as strings) to numbers
 */
function parseDecimal(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return Number(value);
  return 0;
}

export { API_URL, API_BASE, fetchAPI, buildQueryString, parseDecimal };
export type { StrapiResponse, StrapiError };

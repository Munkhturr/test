/**
 * Loan Products API Service
 */

import { fetchAPI, buildQueryString, parseDecimal, type StrapiResponse } from '@/lib/strapi';

export interface LoanProduct {
  id: number;
  documentId: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon?: string;
  category: 'personal' | 'business' | 'trust';
  featured: boolean;
  active: boolean;
  minAmount: number;
  maxAmount: number;
  minTerm: number;
  maxTerm: number;
  interestRateMin: number;
  interestRateMax: number;
  requirements?: Record<string, any>;
  documents?: Record<string, any>;
  features?: Record<string, any>;
  benefits?: Record<string, any>;
  heroImage?: {
    url: string;
    alternativeText?: string;
    width: number;
    height: number;
  };
  thumbnailImage?: {
    url: string;
    alternativeText?: string;
    width: number;
    height: number;
  };
  order: number;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

function coerceProductDecimals(product: LoanProduct): LoanProduct {
  return {
    ...product,
    minAmount: parseDecimal(product.minAmount),
    maxAmount: parseDecimal(product.maxAmount),
    minTerm: parseDecimal(product.minTerm),
    maxTerm: parseDecimal(product.maxTerm),
    interestRateMin: parseDecimal(product.interestRateMin),
    interestRateMax: parseDecimal(product.interestRateMax),
  };
}

interface GetLoanProductsParams {
  locale?: string;
  category?: 'personal' | 'business' | 'trust';
  featured?: boolean;
  active?: boolean;
  sort?: string;
}

/**
 * Get all loan products with optional filters
 */
export async function getLoanProducts(
  params: GetLoanProductsParams = {}
): Promise<StrapiResponse<LoanProduct[]>> {
  const {
    locale = 'mn',
    category,
    featured,
    active = true,
    sort = 'order:asc',
  } = params;

  const query = buildQueryString({
    locale,
    ...(category && { 'filters[category][$eq]': category }),
    ...(featured !== undefined && { 'filters[featured][$eq]': featured }),
    'filters[active][$eq]': active,
    sort,
    'populate': '*',
  });

  const response = await fetchAPI<StrapiResponse<LoanProduct[]>>(`/loan-products${query}`);
  return {
    ...response,
    data: response.data.map(coerceProductDecimals),
  };
}

/**
 * Get single loan product by slug
 */
export async function getLoanProductBySlug(
  slug: string,
  locale: string = 'mn'
): Promise<LoanProduct | null> {
  const query = buildQueryString({
    locale,
    'filters[slug][$eq]': slug,
    'populate': '*',
  });

  const response = await fetchAPI<StrapiResponse<LoanProduct[]>>(
    `/loan-products${query}`
  );

  const product = response.data[0];
  return product ? coerceProductDecimals(product) : null;
}

/**
 * Get single loan product by ID
 */
export async function getLoanProductById(
  id: string,
  locale: string = 'mn'
): Promise<LoanProduct | null> {
  const query = buildQueryString({
    locale,
    'populate': '*',
  });

  try {
    const response = await fetchAPI<StrapiResponse<LoanProduct>>(
      `/loan-products/${id}${query}`
    );
    return coerceProductDecimals(response.data);
  } catch (error) {
    console.error('Failed to fetch loan product:', error);
    return null;
  }
}

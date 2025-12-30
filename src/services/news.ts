/**
 * News Articles API Service
 */

import { fetchAPI, buildQueryString, type StrapiResponse } from '../lib/strapi';

import { API_URL } from '../lib/strapi';

export interface NewsArticle {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedDate: string;
  stats: 'draft' | 'published' | 'archived';
  category: 'announcement' | 'press-release' | 'financial-news' | 'company-update';
  featuredImage?: {
    url: string;
    alternativeText?: string;
    width: number;
    height: number;
  };
  featured: boolean;
  views: number;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

/**
 * Get full URL for Strapi media
 */
export function getMediaUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${API_URL}${url}`;
}

interface GetNewsArticlesParams {
  locale?: string;
  page?: number;
  pageSize?: number;
  status?: 'draft' | 'published' | 'archived';
  featured?: boolean;
  sort?: string;
}

/**
 * Get all news articles with optional filters
 */
export async function getNewsArticles(
  params: GetNewsArticlesParams = {}
): Promise<StrapiResponse<NewsArticle[]>> {
  const {
    locale = 'mn',
    page = 1,
    pageSize = 10,
    status = 'published',
    featured,
    sort = 'publishedDate:desc',
  } = params;

  const query = buildQueryString({
    locale,
    'pagination[page]': page,
    'pagination[pageSize]': pageSize,
    'filters[stats][$eq]': status,
    ...(featured !== undefined && { 'filters[featured][$eq]': featured }),
    sort,
    'populate': '*',
  });

  return fetchAPI<StrapiResponse<NewsArticle[]>>(`/news-articles${query}`);
}

/**
 * Get single news article by slug
 */
export async function getNewsArticleBySlug(
  slug: string,
  locale: string = 'mn'
): Promise<NewsArticle | null> {
  const query = buildQueryString({
    locale,
    'filters[slug][$eq]': slug,
    'populate': '*',
  });

  const response = await fetchAPI<StrapiResponse<NewsArticle[]>>(
    `/news-articles${query}`
  );

  return response.data[0] || null;
}

/**
 * Get single news article by ID
 */
export async function getNewsArticleById(
  id: string,
  locale: string = 'mn'
): Promise<NewsArticle | null> {
  const query = buildQueryString({
    locale,
    'populate': '*',
  });

  try {
    const response = await fetchAPI<StrapiResponse<NewsArticle>>(
      `/news-articles/${id}${query}`
    );
    return response.data;
  } catch (error) {
    console.error('Failed to fetch news article:', error);
    return null;
  }
}

/**
 * Downloadable Files API Service
 */

import { fetchAPI, buildQueryString, API_URL, type StrapiResponse } from '@/lib/strapi';

export interface DownloadableFile {
  id: number;
  documentId: string;
  title: string;
  description?: string;
  slug: string;
  category: 'document' | 'form' | 'guide' | 'report' | 'other';
  file: {
    id: number;
    url: string;
    name: string;
    size: number;
    mime: string;
    ext: string;
  };
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

/**
 * Get full URL for file download from Strapi
 */
export function getFileUrl(file: DownloadableFile): string {
  if (!file?.file?.url) return '';
  const url = file.file.url;
  // If URL is relative (starts with /), prepend API_URL
  if (url.startsWith('/')) return `${API_URL}${url}`;
  return url;
}

interface GetDownloadableFilesParams {
  locale?: string;
  category?: DownloadableFile['category'];
  slug?: string;
}

/**
 * Get all downloadable files with optional filters
 */
export async function getDownloadableFiles(
  params: GetDownloadableFilesParams = {}
): Promise<StrapiResponse<DownloadableFile[]>> {
  const { category, slug } = params;

  const query = buildQueryString({
    ...(category && { 'filters[category][$eq]': category }),
    ...(slug && { 'filters[slug][$eq]': slug }),
    'populate': 'file',
  });

  return fetchAPI<StrapiResponse<DownloadableFile[]>>(`/downloadable-files${query}`);
}

/**
 * Get single downloadable file by slug
 */
export async function getDownloadableFileBySlug(
  slug: string
): Promise<DownloadableFile | null> {
  const query = buildQueryString({
    'filters[slug][$eq]': slug,
    'populate': 'file',
  });

  const response = await fetchAPI<StrapiResponse<DownloadableFile[]>>(
    `/downloadable-files${query}`
  );

  return response.data[0] || null;
}

/**
 * Get license document specifically
 */
export async function getLicenseDocument(): Promise<DownloadableFile | null> {
  return getDownloadableFileBySlug('license');
}

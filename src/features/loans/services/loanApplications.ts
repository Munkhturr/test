/**
 * Loan Applications API Service
 */

import { fetchAPI, type StrapiResponse } from '@/lib/strapi';

export interface LoanApplicationData {
  productSlug: string;
  productName: string;
  amount: number;
  term?: number;
  lastName: string;
  firstName: string;
  register?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female';
  hasCoBorrower?: boolean;
  coLastName?: string;
  coFirstName?: string;
  company?: string;
  employmentStatus?: 'employed' | 'self-employed' | 'business';
  salary?: number;
  carModel?: string;
  carYear?: number;
  carPrice?: number;
  carDownPayment?: number;
  phone: string;
  email?: string;
  address?: string;
  documents?: any;
  notes?: string;
}

export interface LoanApplication extends LoanApplicationData {
  id: number;
  documentId: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected' | 'completed';
  assignedTo?: string;
  reviewedAt?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Submit a new loan application
 */
export async function submitLoanApplication(
  data: LoanApplicationData
): Promise<StrapiResponse<LoanApplication>> {
  return fetchAPI<StrapiResponse<LoanApplication>>('/loan-applications', {
    method: 'POST',
    body: JSON.stringify({ data }),
  });
}

/**
 * Fire-and-forget email notification for loan application submissions
 */
export async function sendLoanApplicationEmail(data: LoanApplicationData): Promise<void> {
  try {
    await fetch('/api/send-loan-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    console.warn('Loan application email notification failed');
  }
}

/**
 * Get loan application by ID
 */
export async function getLoanApplicationById(
  id: string
): Promise<LoanApplication | null> {
  try {
    const response = await fetchAPI<StrapiResponse<LoanApplication>>(
      `/loan-applications/${id}`
    );
    return response.data;
  } catch (error) {
    console.error('Failed to fetch loan application:', error);
    return null;
  }
}

/**
 * Get all loan applications (admin)
 */
export async function getLoanApplications(
  params: {
    status?: string;
    page?: number;
    pageSize?: number;
  } = {}
): Promise<StrapiResponse<LoanApplication[]>> {
  const { status, page = 1, pageSize = 25 } = params;

  const queryParams: Record<string, any> = {
    'pagination[page]': page,
    'pagination[pageSize]': pageSize,
    'sort[0]': 'createdAt:desc',
  };

  if (status) {
    queryParams['filters[status][$eq]'] = status;
  }

  const queryString = new URLSearchParams(queryParams).toString();

  return fetchAPI<StrapiResponse<LoanApplication[]>>(
    `/loan-applications?${queryString}`
  );
}

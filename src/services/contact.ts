/**
 * Contact API Service
 */

import { fetchAPI, type StrapiResponse } from '../lib/strapi';

export interface ContactFormData {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

export interface Contact extends ContactFormData {
  id: number;
  documentId: string;
  status: 'new' | 'read' | 'responded' | 'archived';
  createdAt: string;
  updatedAt: string;
}

/**
 * Submit a contact form
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<StrapiResponse<Contact>> {
  return fetchAPI<StrapiResponse<Contact>>('/contacts', {
    method: 'POST',
    body: JSON.stringify({ data }),
  });
}

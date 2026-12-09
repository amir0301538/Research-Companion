import type { CvMetadata, TeamMember } from '../types';

const apiBase = import.meta.env.VITE_API_URL ?? '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message?.join?.(', ') ?? body.message ?? 'Request failed');
  return body as T;
}

export const api = {
  team: () => request<TeamMember[]>('/team'),
  cvMetadata: (memberId: string) => request<CvMetadata>(`/cvs/${memberId}/metadata`),
  cvPreviewUrl: (memberId: string) => `${apiBase}/cvs/${memberId}/preview`,
  cvDownloadUrl: (memberId: string) => `${apiBase}/cvs/${memberId}/download`,
  requestCode: (memberId: string, recipientEmail: string) =>
    request<{ message: string; deliveryMode: 'smtp' | 'preview'; developmentCode?: string }>(
      `/cvs/${memberId}/request-verification`,
      { method: 'POST', body: JSON.stringify({ recipientEmail }) },
    ),
  sendCv: (memberId: string, payload: Record<string, unknown>) =>
    request<{ message: string; deliveryMode: 'smtp' | 'preview'; preview?: string }>(`/cvs/${memberId}/send-email`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  contact: (payload: Record<string, unknown>) =>
    request<{ message: string; deliveryMode: 'smtp' | 'preview' }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

import type { FundingRecord, FundingSummary, VerificationFinding } from './types';

async function get<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`DIRA API request failed (${response.status} ${response.statusText})`);
  }
  return response.json() as Promise<T>;
}

export const diraApi = {
  summary: () => get<FundingSummary>('/api/funding/summary'),
  records: () => get<FundingRecord[]>('/api/funding'),
  verifications: () => get<VerificationFinding[]>('/api/verification'),
};

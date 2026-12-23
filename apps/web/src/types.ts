export type FundingDomain = 'NG-CDF' | 'NGAAF' | 'Capitation';

export interface FundingRecord {
  id: string;
  reference: string;
  domain: FundingDomain;
  entity: string;
  county: string;
  period: string;
  allocationKes: number;
  disbursedKes: number;
  receivedKes: number | null;
  expenditureKes: number | null;
  sourceLabel: string;
  status: 'verified' | 'pending_review';
  updatedAt: string;
}

export interface FundingSummary {
  recordCount: number;
  totalAllocationKes: number;
  totalReceivedKes: number;
  pendingReviewCount: number;
  domainTotals: Array<{
    domain: FundingDomain;
    allocationKes: number;
    receivedKes: number;
  }>;
}

export interface VerificationFinding {
  recordId: string;
  reference: string;
  entity: string;
  domain: FundingDomain;
  status: 'matched' | 'discrepancy' | 'missing_evidence';
  differenceKes: number | null;
  explanation: string;
}

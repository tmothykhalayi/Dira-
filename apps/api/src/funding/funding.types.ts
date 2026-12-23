export type FundingDomain = 'NG-CDF' | 'NGAAF' | 'Capitation';
export type RecordStatus = 'verified' | 'pending_review';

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
  status: RecordStatus;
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

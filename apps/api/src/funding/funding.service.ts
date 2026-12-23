import { Injectable, NotFoundException } from '@nestjs/common';
import { fundingRecords } from './funding.data';
import { FundingDomain, FundingRecord, FundingSummary } from './funding.types';

@Injectable()
export class FundingService {
  findAll(domain?: FundingDomain): FundingRecord[] {
    return fundingRecords.filter((record) => !domain || record.domain === domain);
  }

  findOne(id: string): FundingRecord {
    const record = fundingRecords.find((item) => item.id === id);
    if (!record) {
      throw new NotFoundException(`Funding record ${id} was not found`);
    }
    return record;
  }

  getSummary(): FundingSummary {
    const domains: FundingDomain[] = ['NG-CDF', 'NGAAF', 'Capitation'];
    return {
      recordCount: fundingRecords.length,
      totalAllocationKes: fundingRecords.reduce(
        (total, record) => total + record.allocationKes,
        0,
      ),
      totalReceivedKes: fundingRecords.reduce(
        (total, record) => total + (record.receivedKes ?? 0),
        0,
      ),
      pendingReviewCount: fundingRecords.filter(
        (record) => record.status === 'pending_review',
      ).length,
      domainTotals: domains.map((domain) => {
        const records = fundingRecords.filter((record) => record.domain === domain);
        return {
          domain,
          allocationKes: records.reduce((total, record) => total + record.allocationKes, 0),
          receivedKes: records.reduce(
            (total, record) => total + (record.receivedKes ?? 0),
            0,
          ),
        };
      }),
    };
  }
}

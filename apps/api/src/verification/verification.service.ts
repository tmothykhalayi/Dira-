import { Injectable } from '@nestjs/common';
import { FundingService } from '../funding/funding.service';
import { FundingRecord } from '../funding/funding.types';

export type VerificationStatus = 'matched' | 'discrepancy' | 'missing_evidence';

export interface VerificationFinding {
  recordId: string;
  reference: string;
  entity: string;
  domain: FundingRecord['domain'];
  status: VerificationStatus;
  differenceKes: number | null;
  explanation: string;
}

@Injectable()
export class VerificationService {
  constructor(private readonly fundingService: FundingService) {}

  verifyAll(): VerificationFinding[] {
    return this.fundingService.findAll().map((record) => {
      if (record.receivedKes === null) {
        return {
          recordId: record.id,
          reference: record.reference,
          entity: record.entity,
          domain: record.domain,
          status: 'missing_evidence',
          differenceKes: null,
          explanation:
            'No recipient receipt amount is recorded, so the disbursement cannot yet be compared with a receipt.',
        };
      }

      const differenceKes = record.disbursedKes - record.receivedKes;
      if (differenceKes === 0) {
        return {
          recordId: record.id,
          reference: record.reference,
          entity: record.entity,
          domain: record.domain,
          status: 'matched',
          differenceKes,
          explanation:
            'The recorded disbursement and receipt amounts match. This check does not independently verify either source record.',
        };
      }

      return {
        recordId: record.id,
        reference: record.reference,
        entity: record.entity,
        domain: record.domain,
        status: 'discrepancy',
        differenceKes,
        explanation: `The recorded disbursement exceeds the recipient-reported receipt by KES ${differenceKes.toLocaleString('en-KE')}. Review the source records and any timing, instalment, or correction details.`,
      };
    });
  }
}

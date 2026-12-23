import { FundingService } from '../funding/funding.service';
import { VerificationService } from './verification.service';

describe('VerificationService', () => {
  it('distinguishes a missing receipt from a matching amount', () => {
    const service = new VerificationService(new FundingService());
    const findings = service.verifyAll();

    expect(findings.find((finding) => finding.recordId === 'rec-004')).toMatchObject({
      status: 'missing_evidence',
      differenceKes: null,
    });
    expect(findings.find((finding) => finding.recordId === 'rec-001')).toMatchObject({
      status: 'matched',
      differenceKes: 0,
    });
  });

  it('calculates the disbursement-to-receipt difference without asserting wrongdoing', () => {
    const service = new VerificationService(new FundingService());
    const finding = service.verifyAll().find((item) => item.recordId === 'rec-002');

    expect(finding).toMatchObject({
      status: 'discrepancy',
      differenceKes: 300000,
    });
    expect(finding?.explanation).toContain('Review the source records');
  });
});

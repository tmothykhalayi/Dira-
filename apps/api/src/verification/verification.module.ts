import { Module } from '@nestjs/common';
import { FundingModule } from '../funding/funding.module';
import { VerificationController } from './verification.controller';
import { VerificationService } from './verification.service';

@Module({
  imports: [FundingModule],
  controllers: [VerificationController],
  providers: [VerificationService],
})
export class VerificationModule {}

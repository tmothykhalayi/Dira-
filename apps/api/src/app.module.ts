import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { FundingModule } from './funding/funding.module';
import { VerificationModule } from './verification/verification.module';

@Module({
  imports: [FundingModule, VerificationModule],
  controllers: [AppController],
})
export class AppModule {}

import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';
import { FundingService } from './funding.service';
import { FundingDomain } from './funding.types';

const fundingDomains: FundingDomain[] = ['NG-CDF', 'NGAAF', 'Capitation'];

@Controller('funding')
export class FundingController {
  constructor(private readonly fundingService: FundingService) {}

  @Get('summary')
  getSummary() {
    return this.fundingService.getSummary();
  }

  @Get()
  findAll(@Query('domain') domain?: string) {
    if (domain && !fundingDomains.includes(domain as FundingDomain)) {
      throw new BadRequestException(
        `Unsupported funding domain. Choose one of: ${fundingDomains.join(', ')}`,
      );
    }
    return this.fundingService.findAll(domain as FundingDomain | undefined);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fundingService.findOne(id);
  }
}

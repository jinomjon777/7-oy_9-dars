import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('Xisobot (Dashboard)')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @ApiOperation({ summary: "Bosh sahifa statistikasi (xisobot)" })
  getStats() {
    return this.dashboardService.getDashboardStats();
  }
}

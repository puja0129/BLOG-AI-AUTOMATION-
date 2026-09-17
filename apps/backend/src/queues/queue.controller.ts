import {
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  Version,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { QueueService } from './queue.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('queues')
@Controller({ path: 'queues', version: '1' })
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Get('stats')
  @Roles('SUPER_ADMIN', 'ADMIN')
  @ApiOperation({ summary: 'Get all queue stats' })
  getAllStats() {
    return this.queueService.getAllQueueStats();
  }

  @Get(':name/stats')
  @Roles('SUPER_ADMIN', 'ADMIN')
  @ApiOperation({ summary: 'Get single queue stats' })
  getStats(@Param('name') name: string) {
    return this.queueService.getQueueStats(name);
  }

  @Post(':name/pause')
  @Roles('SUPER_ADMIN', 'ADMIN')
  @ApiOperation({ summary: 'Pause a queue' })
  pause(@Param('name') name: string) {
    return this.queueService.pauseQueue(name);
  }

  @Post(':name/resume')
  @Roles('SUPER_ADMIN', 'ADMIN')
  @ApiOperation({ summary: 'Resume a paused queue' })
  resume(@Param('name') name: string) {
    return this.queueService.resumeQueue(name);
  }

  @Post(':name/drain')
  @Roles('SUPER_ADMIN')
  @ApiOperation({ summary: 'Drain a queue (remove all waiting jobs)' })
  drain(@Param('name') name: string) {
    return this.queueService.drainQueue(name);
  }
}

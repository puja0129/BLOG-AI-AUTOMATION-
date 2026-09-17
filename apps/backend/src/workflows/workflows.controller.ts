import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { WorkflowsService } from './workflows.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('workflows')
@Controller({ path: 'workflows', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WorkflowsController {
  constructor(private readonly workflowsService: WorkflowsService) {}

  @Get()
  findAll(@CurrentUser('id') userId: string) {
    return this.workflowsService.findAll(userId);
  }

  @Get('blog/:blogId')
  findByBlog(@Param('blogId') blogId: string) {
    return this.workflowsService.findByBlog(blogId);
  }
}

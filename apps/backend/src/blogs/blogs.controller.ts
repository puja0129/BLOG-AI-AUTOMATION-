import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Version } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BlogsService } from './blogs.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('blogs')
@Controller({ path: 'blogs', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new blog and start AI generation workflow' })
  create(
    @CurrentUser('id') userId: string,
    @Body() body: { topic: string; targetKeywords: string[]; tone?: string; targetAudience?: string },
  ) {
    return this.blogsService.create(userId, body);
  }

  @Get()
  @ApiOperation({ summary: 'List all blogs' })
  findAll(
    @CurrentUser('id') userId: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
    @Query('status') status?: string,
  ) {
    return this.blogsService.findAll(userId, +page, +limit, status);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  getStats(@CurrentUser('id') userId: string) {
    return this.blogsService.getDashboardStats(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a blog by ID' })
  findOne(@Param('id') id: string) {
    return this.blogsService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a blog' })
  update(@Param('id') id: string, @Body() body: any) {
    return this.blogsService.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a blog' })
  remove(@Param('id') id: string) {
    return this.blogsService.delete(id);
  }
}

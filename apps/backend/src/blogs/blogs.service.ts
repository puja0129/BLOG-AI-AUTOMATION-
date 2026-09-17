import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { QueueService } from '../queues/queue.service';
import { QUEUE_NAMES } from '../queues/queue.constants';

@Injectable()
export class BlogsService {
  constructor(
    private prisma: PrismaService,
    private queueService: QueueService,
  ) {}

  async create(userId: string, data: { topic: string; targetKeywords: string[]; tone?: string; targetAudience?: string; language?: string }) {
    const blog = await this.prisma.blog.create({
      data: {
        userId,
        title: data.topic,
        topic: data.topic,
        targetKeywords: data.targetKeywords,
        tone: data.tone,
        targetAudience: data.targetAudience,
        language: data.language || 'en',
        status: 'DRAFT',
      },
    });

    // Create workflow record
    const workflow = await this.prisma.workflow.create({
      data: { blogId: blog.id, userId, status: 'PENDING', currentStep: 'research' },
    });

    // Queue research job — starts the pipeline
    await this.queueService.addJob(QUEUE_NAMES.RESEARCH, 'research', {
      blogId: blog.id,
      workflowId: workflow.id,
      topic: data.topic,
      targetKeywords: data.targetKeywords,
    });

    return { blog, workflow };
  }

  async findAll(userId: string, page = 1, limit = 20, status?: string) {
    const skip = (page - 1) * limit;
    const where = { userId, ...(status ? { status: status as any } : {}) };
    const [blogs, total] = await Promise.all([
      this.prisma.blog.findMany({
        where, skip, take: limit,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true, title: true, topic: true, status: true, slug: true,
          seoScore: true, qualityScore: true, wordCount: true,
          publishedAt: true, scheduledAt: true, createdAt: true, updatedAt: true,
        },
      }),
      this.prisma.blog.count({ where }),
    ]);
    return { blogs, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { id },
      include: { workflow: true, seoAnalysis: true, versions: { orderBy: { version: 'desc' }, take: 5 } },
    });
    if (!blog) throw new NotFoundException('Blog not found');
    return blog;
  }

  async update(id: string, data: Partial<{ title: string; content: string; status: any; metaTitle: string; metaDescription: string; slug: string }>) {
    // Create version if content is being updated
    if (data.content) {
      const blog = await this.prisma.blog.findUnique({ where: { id } });
      if (blog?.content) {
        const version = await this.prisma.blogVersion.count({ where: { blogId: id } });
        await this.prisma.blogVersion.create({
          data: { blogId: id, version: version + 1, content: blog.content, title: blog.title },
        });
      }
    }
    return this.prisma.blog.update({ where: { id }, data });
  }

  async delete(id: string) {
    await this.prisma.blog.delete({ where: { id } });
    return { message: 'Blog deleted' };
  }

  async getDashboardStats(userId: string) {
    const [total, published, scheduled, drafts, avgSeo] = await Promise.all([
      this.prisma.blog.count({ where: { userId } }),
      this.prisma.blog.count({ where: { userId, status: 'PUBLISHED' } }),
      this.prisma.blog.count({ where: { userId, status: 'SCHEDULED' } }),
      this.prisma.blog.count({ where: { userId, status: 'DRAFT' } }),
      this.prisma.blog.aggregate({ where: { userId, seoScore: { not: null } }, _avg: { seoScore: true } }),
    ]);
    return {
      total, published, scheduled, drafts,
      avgSeoScore: Math.round(avgSeo._avg.seoScore || 0),
    };
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class WorkflowsService {
  constructor(private prisma: PrismaService) {}

  async findByBlog(blogId: string) {
    return this.prisma.workflow.findUnique({
      where: { blogId },
      include: { jobs: { orderBy: { createdAt: 'asc' } } },
    });
  }

  async findAll(userId: string) {
    return this.prisma.workflow.findMany({
      where: { userId },
      include: { blog: { select: { title: true, status: true } } },
      orderBy: { updatedAt: 'desc' },
    });
  }
}

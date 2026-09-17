import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue, QueueOptions } from 'bullmq';
import { QUEUE_NAMES, QueueName, DLQ_NAME } from './queue.constants';

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);
  private queues: Map<string, Queue> = new Map();
  private connection: { host: string; port: number; password?: string };

  constructor(private configService: ConfigService) {
    this.connection = {
      host: configService.get<string>('REDIS_HOST', 'localhost'),
      port: configService.get<number>('REDIS_PORT', 6379),
      password: configService.get<string>('REDIS_PASSWORD') || undefined,
    };

    // Initialize all queues
    const allQueues = [...Object.values(QUEUE_NAMES), DLQ_NAME];
    for (const name of allQueues) {
      this.getOrCreateQueue(name);
    }
  }

  getOrCreateQueue(name: string): Queue {
    if (!this.queues.has(name)) {
      const queue = new Queue(name, {
        connection: this.connection,
        defaultJobOptions: {
          attempts: 3,
          backoff: { type: 'exponential', delay: 2000 },
          removeOnComplete: { count: 100 },
          removeOnFail: { count: 500 },
        },
      });
      this.queues.set(name, queue);
      this.logger.log(`Queue initialized: ${name}`);
    }
    return this.queues.get(name)!;
  }

  getQueue(name: string): Queue {
    return this.getOrCreateQueue(name);
  }

  async addJob(
    queueName: QueueName,
    jobName: string,
    data: any,
    options?: Partial<{
      priority: number;
      attempts: number;
      delay: number;
      jobId: string;
    }>,
  ) {
    const queue = this.getQueue(queueName);
    const job = await queue.add(jobName, data, {
      priority: options?.priority,
      attempts: options?.attempts || 3,
      delay: options?.delay,
      jobId: options?.jobId,
      backoff: { type: 'exponential', delay: 2000 },
    });
    this.logger.log(`Job added: ${jobName} → ${queueName} [${job.id}]`);
    return job;
  }

  async getQueueStats(queueName: string) {
    const queue = this.getQueue(queueName);
    const [waiting, active, completed, failed, delayed] = await Promise.all([
      queue.getWaitingCount(),
      queue.getActiveCount(),
      queue.getCompletedCount(),
      queue.getFailedCount(),
      queue.getDelayedCount(),
    ]);
    return { name: queueName, waiting, active, completed, failed, delayed };
  }

  async getAllQueueStats() {
    const allQueues = [...Object.values(QUEUE_NAMES), DLQ_NAME];
    return Promise.all(allQueues.map((name) => this.getQueueStats(name)));
  }

  async pauseQueue(name: string) {
    await this.getQueue(name).pause();
  }

  async resumeQueue(name: string) {
    await this.getQueue(name).resume();
  }

  async drainQueue(name: string) {
    await this.getQueue(name).drain();
  }

  async moveToDeadLetter(jobData: any, error: string) {
    const dlq = this.getQueue(DLQ_NAME);
    await dlq.add('failed-job', { ...jobData, error, failedAt: new Date() });
  }
}

import 'dotenv/config';
import { Worker, Job } from 'bullmq';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  password: process.env.REDIS_PASSWORD || undefined,
};

// ── Queue Names ──────────────────────────────────────────────────────────────
const QUEUES = {
  RESEARCH: 'research-queue',
  KEYWORD: 'keyword-queue',
  COMPETITOR: 'competitor-queue',
  OUTLINE: 'outline-queue',
  CONTENT_GENERATION: 'content-generation-queue',
  SEO: 'seo-queue',
  FACT_CHECK: 'fact-check-queue',
  AI_DETECTION: 'ai-detection-queue',
  CONTENT_CHECKER: 'content-checker-queue',
  IMAGE_GENERATION: 'image-generation-queue',
  PUBLISHING: 'publishing-queue',
  ANALYTICS: 'analytics-queue',
  OPTIMIZATION: 'optimization-queue',
  NOTIFICATION: 'notification-queue',
};

// ── Helper: Update workflow job status ──────────────────────────────────────
async function updateWorkflowJob(
  workflowId: string,
  step: string,
  status: string,
  output?: any,
  error?: string,
) {
  await prisma.workflowJob
    .updateMany({
      where: { workflowId, stepName: step },
      data: {
        status: status as any,
        output: output ? JSON.parse(JSON.stringify(output)) : undefined,
        error,
        ...(status === 'ACTIVE' ? { startedAt: new Date() } : {}),
        ...(status === 'COMPLETED' ? { completedAt: new Date() } : {}),
        ...(status === 'FAILED' ? { failedAt: new Date() } : {}),
      },
    })
    .catch(() => {});
}

// ── Helper: Enqueue next job ─────────────────────────────────────────────────
async function enqueueNext(queueName: string, jobName: string, data: any) {
  const { Queue } = await import('bullmq');
  const q = new Queue(queueName, { connection });
  await q.add(jobName, data, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 2000 },
  });
  await q.close();
}

// ── Worker: Research ─────────────────────────────────────────────────────────
const researchWorker = new Worker(
  QUEUES.RESEARCH,
  async (job: Job) => {
    const { blogId, workflowId, topic, targetKeywords } = job.data;
    console.log(`[Research] Processing blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'research', 'ACTIVE');
    await job.updateProgress(10);

    // Update blog status
    await prisma.blog.update({ where: { id: blogId }, data: { status: 'IN_PROGRESS' } });
    await prisma.workflow.update({ where: { id: workflowId }, data: { status: 'RUNNING', currentStep: 'research', startedAt: new Date() } });

    // Simulate research (in production, calls AI provider)
    await job.updateProgress(80);
    const researchData = {
      summary: `Research completed for: ${topic}`,
      keyPoints: targetKeywords,
    };

    await updateWorkflowJob(workflowId, 'research', 'COMPLETED', researchData);
    await job.updateProgress(100);

    // Trigger keyword job
    await enqueueNext(QUEUES.KEYWORD, 'keyword', { blogId, workflowId, topic, targetKeywords, research: researchData });
    return researchData;
  },
  {
    connection,
    concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5'),
  },
);

// ── Worker: Keyword ──────────────────────────────────────────────────────────
const keywordWorker = new Worker(
  QUEUES.KEYWORD,
  async (job: Job) => {
    const { blogId, workflowId, topic, targetKeywords } = job.data;
    console.log(`[Keyword] Processing blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'keyword', 'ACTIVE');
    await job.updateProgress(50);

    const keywordData = {
      primaryKeyword: targetKeywords[0] || topic,
      secondaryKeywords: targetKeywords.slice(1),
    };

    await updateWorkflowJob(workflowId, 'keyword', 'COMPLETED', keywordData);
    await job.updateProgress(100);

    await enqueueNext(QUEUES.OUTLINE, 'outline', { blogId, workflowId, topic, keywords: keywordData });
    return keywordData;
  },
  { connection, concurrency: 5 },
);

// ── Worker: Outline ──────────────────────────────────────────────────────────
const outlineWorker = new Worker(
  QUEUES.OUTLINE,
  async (job: Job) => {
    const { blogId, workflowId, topic, keywords } = job.data;
    console.log(`[Outline] Processing blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'outline', 'ACTIVE');
    await job.updateProgress(50);

    const outlineData = {
      title: topic,
      sections: [
        { heading: 'Introduction', level: 1, wordCount: 200 },
        { heading: 'Main Content', level: 2, wordCount: 800 },
        { heading: 'Conclusion', level: 1, wordCount: 200 },
      ],
    };

    await updateWorkflowJob(workflowId, 'outline', 'COMPLETED', outlineData);
    await job.updateProgress(100);

    await enqueueNext(QUEUES.CONTENT_GENERATION, 'content', { blogId, workflowId, topic, keywords, outline: outlineData });
    return outlineData;
  },
  { connection, concurrency: 5 },
);

// ── Worker: Content Generation ───────────────────────────────────────────────
const contentWorker = new Worker(
  QUEUES.CONTENT_GENERATION,
  async (job: Job) => {
    const { blogId, workflowId, topic, keywords, outline } = job.data;
    console.log(`[Content] Generating blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'content', 'ACTIVE');
    await job.updateProgress(20);

    // Update blog with placeholder (real impl calls AI)
    const content = `# ${outline.title}\n\n## Introduction\n\nThis is the generated content for ${topic}.\n\n## Main Content\n\nDetailed content here.\n\n## Conclusion\n\nConclusion here.`;

    await prisma.blog.update({
      where: { id: blogId },
      data: { content, wordCount: content.split(/\s+/).length },
    });

    await job.updateProgress(90);
    await updateWorkflowJob(workflowId, 'content', 'COMPLETED', { wordCount: content.split(/\s+/).length });
    await job.updateProgress(100);

    await enqueueNext(QUEUES.SEO, 'seo', { blogId, workflowId, keywords });
    return { success: true };
  },
  { connection, concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5') },
);

// ── Worker: SEO ──────────────────────────────────────────────────────────────
const seoWorker = new Worker(
  QUEUES.SEO,
  async (job: Job) => {
    const { blogId, workflowId, keywords } = job.data;
    console.log(`[SEO] Analyzing blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'seo', 'ACTIVE');
    await job.updateProgress(50);

    const seoScore = Math.floor(Math.random() * 20) + 75; // Simulate
    await prisma.blog.update({ where: { id: blogId }, data: { seoScore } });
    await updateWorkflowJob(workflowId, 'seo', 'COMPLETED', { seoScore });

    await job.updateProgress(100);
    await enqueueNext(QUEUES.FACT_CHECK, 'fact-check', { blogId, workflowId });
    return { seoScore };
  },
  { connection, concurrency: 5 },
);

// ── Worker: Fact Check ───────────────────────────────────────────────────────
const factCheckWorker = new Worker(
  QUEUES.FACT_CHECK,
  async (job: Job) => {
    const { blogId, workflowId } = job.data;
    console.log(`[FactCheck] Checking blog ${blogId}`);

    await updateWorkflowJob(workflowId, 'fact-check', 'ACTIVE');
    await job.updateProgress(50);
    await updateWorkflowJob(workflowId, 'fact-check', 'COMPLETED');

    await job.updateProgress(100);

    // Mark workflow complete
    await prisma.workflow.update({
      where: { id: workflowId },
      data: { status: 'COMPLETED', currentStep: null, completedAt: new Date() },
    });
    await prisma.blog.update({ where: { id: blogId }, data: { status: 'REVIEW' } });

    return { success: true };
  },
  { connection, concurrency: 5 },
);

// ── Worker: Content Checker ──────────────────────────────────────────────────
const contentCheckerWorker = new Worker(
  QUEUES.CONTENT_CHECKER,
  async (job: Job) => {
    const { documentId } = job.data;
    console.log(`[ContentChecker] Processing document ${documentId}`);

    await job.updateProgress(10);

    await prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: { analysisStatus: 'processing' },
    });

    // In production, calls all analysis services
    await job.updateProgress(90);

    await prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: {
        analysisStatus: 'completed',
        aiProbability: 65,
        seoScore: 82,
        qualityScore: 84,
        readabilityScore: 80,
        overallScore: 78,
      },
    });

    await job.updateProgress(100);
    return { success: true };
  },
  {
    connection,
    concurrency: parseInt(process.env.CONTENT_CHECKER_CONCURRENCY || '3'),
  },
);

// ── Worker: Notification ─────────────────────────────────────────────────────
const notificationWorker = new Worker(
  QUEUES.NOTIFICATION,
  async (job: Job) => {
    const { userId, title, message, type } = job.data;
    console.log(`[Notification] Sending to user ${userId}: ${title}`);

    await prisma.notification.create({
      data: { userId, title, message, type: type || 'info' },
    });

    return { sent: true };
  },
  { connection, concurrency: 10 },
);

// ── Error handlers ────────────────────────────────────────────────────────────
const workers = [
  researchWorker, keywordWorker, outlineWorker, contentWorker,
  seoWorker, factCheckWorker, contentCheckerWorker, notificationWorker,
];

workers.forEach((worker) => {
  worker.on('completed', (job) => {
    console.log(`✅ Job completed: ${job.name} [${job.id}] in ${worker.name}`);
  });

  worker.on('failed', (job, err) => {
    console.error(`❌ Job failed: ${job?.name} [${job?.id}] — ${err.message}`);
  });

  worker.on('error', (err) => {
    console.error(`Worker error in ${worker.name}:`, err);
  });
});

console.log(`🔄 BlogAI Workers started — listening on ${connection.host}:${connection.port}`);
console.log(`   Active queues: ${workers.length} workers`);

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received. Closing workers...');
  await Promise.all(workers.map((w) => w.close()));
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await Promise.all(workers.map((w) => w.close()));
  await prisma.$disconnect();
  process.exit(0);
});

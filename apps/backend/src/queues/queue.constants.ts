// Queue names — single source of truth
export const QUEUE_NAMES = {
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
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

// Default job options with exponential backoff
export const DEFAULT_JOB_OPTIONS = {
  attempts: 3,
  backoff: {
    type: 'exponential' as const,
    delay: 2000,
  },
  removeOnComplete: { count: 100, age: 3600 },
  removeOnFail: { count: 500 },
};

// Dead letter queue name
export const DLQ_NAME = 'dead-letter-queue';

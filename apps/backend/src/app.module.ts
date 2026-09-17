import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './common/prisma/prisma.module';
import { RedisModule } from './common/redis/redis.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BlogsModule } from './blogs/blogs.module';
import { AIModule } from './ai/ai.module';
import { QueuesModule } from './queues/queues.module';
import { WorkflowsModule } from './workflows/workflows.module';
import { ContentCheckerModule } from './content-checker/content-checker.module';
import { SeoModule } from './seo/seo.module';
import { KeywordsModule } from './keywords/keywords.module';
import { CompetitorsModule } from './competitors/competitors.module';
import { PublishingModule } from './publishing/publishing.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { NotificationsModule } from './notifications/notifications.module';
import { MediaModule } from './media/media.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { SettingsModule } from './settings/settings.module';
import { HealthModule } from './common/health/health.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import appConfig from './common/config/app.config';
import databaseConfig from './common/config/database.config';
import redisConfig from './common/config/redis.config';
import aiConfig from './common/config/ai.config';

@Module({
  imports: [
    // Config
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, redisConfig, aiConfig],
      envFilePath: ['.env', '.env.local'],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 20 },
      { name: 'medium', ttl: 10000, limit: 100 },
      { name: 'long', ttl: 60000, limit: 500 },
    ]),

    // Infrastructure
    PrismaModule,
    RedisModule,

    // Feature modules
    AuthModule,
    UsersModule,
    BlogsModule,
    AIModule,
    QueuesModule,
    WorkflowsModule,
    ContentCheckerModule,
    SeoModule,
    KeywordsModule,
    CompetitorsModule,
    PublishingModule,
    AnalyticsModule,
    NotificationsModule,
    MediaModule,
    AuditLogsModule,
    SettingsModule,
    HealthModule,
    KnowledgeModule,
  ],
})
export class AppModule {}

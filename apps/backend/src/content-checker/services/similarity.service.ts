import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AIProviderService } from '../../ai/providers/ai-provider.service';

@Injectable()
export class SimilarityService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AIProviderService,
  ) {}

  async check(documentId: string, content: string) {
    // Generate embedding for the content
    const embeddingResult = await this.aiProvider.embed(content.slice(0, 8000));

    // Search for similar documents using pgvector
    // Using raw SQL for vector similarity search
    const similar = await this.prisma.$queryRaw<
      { id: string; title: string; similarity: number }[]
    >`
      SELECT id, title, 
        1 - (embedding <=> ${JSON.stringify(embeddingResult.embedding)}::vector) AS similarity
      FROM content_checker_documents
      WHERE id != ${documentId}
        AND embedding IS NOT NULL
      ORDER BY embedding <=> ${JSON.stringify(embeddingResult.embedding)}::vector
      LIMIT 5
    `.catch(() => []);

    // Also check against blog embeddings
    const similarBlogs = await this.prisma.$queryRaw<
      { id: string; title: string; similarity: number }[]
    >`
      SELECT id, title,
        1 - (embedding <=> ${JSON.stringify(embeddingResult.embedding)}::vector) AS similarity
      FROM blogs
      WHERE embedding IS NOT NULL
      ORDER BY embedding <=> ${JSON.stringify(embeddingResult.embedding)}::vector
      LIMIT 5
    `.catch(() => []);

    const topSimilar = [...similar, ...similarBlogs]
      .filter((s) => s.similarity > 0.7)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5);

    const highestSimilarity =
      topSimilar.length > 0 ? topSimilar[0].similarity * 100 : 0;

    // Save results
    if (topSimilar.length > 0) {
      await this.prisma.similarityResult.deleteMany({ where: { documentId } });
      await this.prisma.similarityResult.createMany({
        data: topSimilar.map((s) => ({
          documentId,
          similarDocId: similar.find((x) => x.id === s.id) ? s.id : undefined,
          similarBlogId: similarBlogs.find((x) => x.id === s.id) ? s.id : undefined,
          similarityScore: s.similarity * 100,
          similarTitle: s.title,
        })),
      });
    }

    await this.prisma.contentCheckerDocument.update({
      where: { id: documentId },
      data: { similarityScore: highestSimilarity },
    });

    return {
      similarityScore: highestSimilarity,
      similar: topSimilar,
      plagiarismNote:
        'External plagiarism verification is not configured. Results shown are vector similarity scores only and do not constitute plagiarism detection.',
    };
  }
}

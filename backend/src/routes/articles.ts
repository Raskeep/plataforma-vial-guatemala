import type { FastifyInstance } from 'fastify';
import { LegalScope } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { requireAuth } from '../lib/auth.js';

const searchQuerySchema = z.object({
  q: z.string().trim().optional().default(''),
  scope: z.enum(['ALL', 'NATIONAL', 'MUNICIPAL']).optional().default('ALL'),
  license: z.enum(['A', 'B', 'C', 'M', 'E']).optional(),
  hasFine: z.enum(['true', 'false']).optional(),
});

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export async function articlesRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/articles/search', { preHandler: [requireAuth] }, async (request, reply) => {
    const parsed = searchQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Parámetros inválidos',
        message: 'Verifica los filtros de búsqueda enviados.',
      });
    }

    const { q, scope, license, hasFine } = parsed.data;

    const articles = await prisma.article.findMany({
      where: {
        source: {
          isActive: true,
          ...(scope === 'NATIONAL' ? { scope: LegalScope.NATIONAL } : {}),
          ...(scope === 'MUNICIPAL' ? { scope: LegalScope.MUNICIPAL } : {}),
        },
        ...(license ? { applicableLicenses: { has: license } } : {}),
        ...(hasFine === 'true' ? { fineAmountGtq: { not: null } } : {}),
      },
      include: {
        source: {
          select: {
            id: true,
            code: true,
            name: true,
            scope: true,
            municipality: true,
          },
        },
      },
      orderBy: [{ source: { scope: 'asc' } }, { articleNumber: 'asc' }],
    });

    const normalizedQuery = normalizeText(q);
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    const scored = articles
      .map((article) => {
        const numberNorm = normalizeText(article.articleNumber);
        const titleNorm = normalizeText(article.title);
        const summaryNorm = normalizeText(article.plainSummary);
        const fullTextNorm = normalizeText(article.fullText);
        const keywordsNorm = article.keywords.map(normalizeText);
        const fineNorm = article.fineAmountGtq ? `q${Number(article.fineAmountGtq)}` : '';

        if (tokens.length === 0) {
          return { article, score: 1 };
        }

        let totalScore = 0;
        for (const token of tokens) {
          let tokenScore = 0;
          if (numberNorm === token) tokenScore += 100;
          else if (numberNorm.includes(token)) tokenScore += 50;

          if (keywordsNorm.some((kw) => kw === token)) tokenScore += 45;
          else if (keywordsNorm.some((kw) => kw.includes(token))) tokenScore += 30;

          if (fineNorm && fineNorm.includes(token.replace(/^q/, 'q'))) tokenScore += 25;
          if (titleNorm.includes(token)) tokenScore += 30;
          if (summaryNorm.includes(token)) tokenScore += 20;
          if (fullTextNorm.includes(token)) tokenScore += 10;

          if (tokenScore === 0) {
            return { article, score: 0 };
          }
          totalScore += tokenScore;
        }

        if (titleNorm.includes(normalizedQuery)) totalScore += 25;

        return { article, score: totalScore };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    return reply.code(200).send({
      total: scored.length,
      articles: scored.map(({ article }) => ({
        id: article.id,
        articleNumber: article.articleNumber,
        title: article.title,
        fullText: article.fullText,
        plainSummary: article.plainSummary,
        fineAmountGtq: article.fineAmountGtq ? Number(article.fineAmountGtq) : null,
        applicableLicenses: article.applicableLicenses,
        keywords: article.keywords,
        isExamRelevant: article.isExamRelevant,
        versionDate: article.versionDate,
        source: article.source,
      })),
    });
  });
}


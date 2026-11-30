export type LegalScope = 'NATIONAL' | 'MUNICIPAL';

export type ScopeFilter = 'ALL' | LegalScope;

export interface LegalSourceSummary {
  id: string;
  code: string;
  name: string;
  scope: LegalScope;
  municipality: string | null;
}

export interface LegalArticle {
  id: string;
  articleNumber: string;
  title: string;
  fullText: string;
  plainSummary: string;
  fineAmountGtq: number | null;
  applicableLicenses: string[];
  keywords: string[];
  isExamRelevant: boolean;
  versionDate: string;
  source: LegalSourceSummary;
}

export interface ArticleSearchResponse {
  total: number;
  articles: LegalArticle[];
}


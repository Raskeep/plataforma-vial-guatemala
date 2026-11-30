-- CreateEnum
CREATE TYPE "LegalScope" AS ENUM ('NATIONAL', 'MUNICIPAL');

-- CreateTable
CREATE TABLE "legal_sources" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "scope" "LegalScope" NOT NULL,
    "municipality" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "legal_sources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" UUID NOT NULL,
    "sourceId" UUID NOT NULL,
    "articleNumber" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "fullText" TEXT NOT NULL,
    "plainSummary" TEXT NOT NULL,
    "fineAmountGtq" DECIMAL(10,2),
    "applicableLicenses" TEXT[],
    "keywords" TEXT[],
    "isExamRelevant" BOOLEAN NOT NULL DEFAULT true,
    "versionDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "learning_modules" (
    "id" UUID NOT NULL,
    "orderIndex" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "iconName" TEXT NOT NULL,
    "targetLicenses" TEXT[],

    CONSTRAINT "learning_modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "module_articles" (
    "moduleId" UUID NOT NULL,
    "articleId" UUID NOT NULL,

    CONSTRAINT "module_articles_pkey" PRIMARY KEY ("moduleId","articleId")
);

-- CreateIndex
CREATE UNIQUE INDEX "legal_sources_code_key" ON "legal_sources"("code");

-- CreateIndex
CREATE INDEX "articles_sourceId_idx" ON "articles"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "articles_sourceId_articleNumber_key" ON "articles"("sourceId", "articleNumber");

-- CreateIndex
CREATE UNIQUE INDEX "learning_modules_orderIndex_key" ON "learning_modules"("orderIndex");

-- CreateIndex
CREATE UNIQUE INDEX "learning_modules_slug_key" ON "learning_modules"("slug");

-- AddForeignKey
ALTER TABLE "articles" ADD CONSTRAINT "articles_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "legal_sources"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_articles" ADD CONSTRAINT "module_articles_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "learning_modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "module_articles" ADD CONSTRAINT "module_articles_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

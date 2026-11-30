-- CreateEnum
CREATE TYPE "OfficialSessionStatus" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'EXPIRED', 'CANCELLED');

-- AlterTable
ALTER TABLE "exam_attempts" ALTER COLUMN "userId" DROP NOT NULL;

-- CreateTable
CREATE TABLE "official_exam_sessions" (
    "id" UUID NOT NULL,
    "tenantId" UUID NOT NULL,
    "examinerId" UUID NOT NULL,
    "pinCode" TEXT NOT NULL,
    "candidateCui" TEXT NOT NULL,
    "candidateName" TEXT NOT NULL,
    "receiptNumber" TEXT NOT NULL,
    "licenseType" "LicenseType" NOT NULL,
    "status" "OfficialSessionStatus" NOT NULL DEFAULT 'PENDING',
    "attemptId" UUID,
    "proctoringAlerts" JSONB NOT NULL DEFAULT '[]',
    "tabSwitchCount" INTEGER NOT NULL DEFAULT 0,
    "certificateFolio" TEXT,
    "auditHash" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "official_exam_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "official_exam_sessions_pinCode_key" ON "official_exam_sessions"("pinCode");

-- CreateIndex
CREATE UNIQUE INDEX "official_exam_sessions_attemptId_key" ON "official_exam_sessions"("attemptId");

-- CreateIndex
CREATE UNIQUE INDEX "official_exam_sessions_certificateFolio_key" ON "official_exam_sessions"("certificateFolio");

-- CreateIndex
CREATE INDEX "official_exam_sessions_tenantId_createdAt_idx" ON "official_exam_sessions"("tenantId", "createdAt");

-- CreateIndex
CREATE INDEX "official_exam_sessions_candidateCui_createdAt_idx" ON "official_exam_sessions"("candidateCui", "createdAt");

-- AddForeignKey
ALTER TABLE "official_exam_sessions" ADD CONSTRAINT "official_exam_sessions_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "official_exam_sessions" ADD CONSTRAINT "official_exam_sessions_examinerId_fkey" FOREIGN KEY ("examinerId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "official_exam_sessions" ADD CONSTRAINT "official_exam_sessions_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "exam_attempts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

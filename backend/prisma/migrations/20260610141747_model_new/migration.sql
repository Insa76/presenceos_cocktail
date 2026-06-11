-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "InteractionType" ADD VALUE 'TASTE_PROFILE_STARTED';
ALTER TYPE "InteractionType" ADD VALUE 'TASTE_PROFILE_COMPLETED';
ALTER TYPE "InteractionType" ADD VALUE 'COCKTAIL_RECOMMENDED';
ALTER TYPE "InteractionType" ADD VALUE 'COCKTAIL_SELECTED';
ALTER TYPE "InteractionType" ADD VALUE 'COCKTAIL_DISMISSED';
ALTER TYPE "InteractionType" ADD VALUE 'SECOND_ROUND_SUGGESTED';

-- CreateTable
CREATE TABLE "TasteProfile" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "fresh" INTEGER NOT NULL DEFAULT 0,
    "sweet" INTEGER NOT NULL DEFAULT 0,
    "citrus" INTEGER NOT NULL DEFAULT 0,
    "bitter" INTEGER NOT NULL DEFAULT 0,
    "strong" INTEGER NOT NULL DEFAULT 0,
    "herbal" INTEGER NOT NULL DEFAULT 0,
    "fruity" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TasteProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "menuItemId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "reason" TEXT,
    "selected" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "menuId" TEXT,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TasteProfile_sessionId_key" ON "TasteProfile"("sessionId");

-- CreateIndex
CREATE INDEX "Recommendation_sessionId_idx" ON "Recommendation"("sessionId");

-- CreateIndex
CREATE INDEX "Recommendation_menuItemId_idx" ON "Recommendation"("menuItemId");

-- AddForeignKey
ALTER TABLE "TasteProfile" ADD CONSTRAINT "TasteProfile_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_menuId_fkey" FOREIGN KEY ("menuId") REFERENCES "Menu"("id") ON DELETE SET NULL ON UPDATE CASCADE;

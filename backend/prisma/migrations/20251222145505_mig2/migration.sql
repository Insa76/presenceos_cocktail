-- AlterTable
ALTER TABLE "Session" ADD COLUMN     "isReturning" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "previousSessionId" TEXT;

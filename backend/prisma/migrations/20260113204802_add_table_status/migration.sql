/*
  Warnings:

  - Added the required column `updatedAt` to the `Zone` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TableStatus" AS ENUM ('FREE', 'OCCUPIED', 'REQUESTED_BILL', 'PAYMENT_PENDING', 'PAID_UNCONFIRMED', 'READY_TO_CLEAR');

-- CreateEnum
CREATE TYPE "TableActorType" AS ENUM ('SYSTEM', 'STAFF', 'ADMIN');

-- CreateEnum
CREATE TYPE "StaffActionType" AS ENUM ('CONFIRM_PAYMENT', 'MARK_READY', 'FORCE_FREE');

-- AlterEnum
ALTER TYPE "InteractionType" ADD VALUE 'PAYMENT_DONE';

-- AlterTable
ALTER TABLE "Session" ALTER COLUMN "startedAt" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "endedAt" SET DATA TYPE TIMESTAMP(3);

-- 1️⃣ Agregar columnas (updatedAt permite NULL temporalmente)
ALTER TABLE "Zone"
ADD COLUMN "status" "TableStatus" NOT NULL DEFAULT 'FREE',
ADD COLUMN "statusAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "updatedAt" TIMESTAMP(3);

-- 2️⃣ Backfill para registros existentes
UPDATE "Zone"
SET "updatedAt" = NOW()
WHERE "updatedAt" IS NULL;

-- 3️⃣ Enforce NOT NULL
ALTER TABLE "Zone"
ALTER COLUMN "updatedAt" SET NOT NULL;

-- CreateTable
CREATE TABLE "TableStatusLog" (
    "id" TEXT NOT NULL,
    "zoneId" TEXT NOT NULL,
    "from" "TableStatus" NOT NULL,
    "to" "TableStatus" NOT NULL,
    "actorType" "TableActorType" NOT NULL,
    "actorId" TEXT,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TableStatusLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaffAction" (
    "id" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "zoneId" TEXT,
    "action" "StaffActionType" NOT NULL,
    "metadata" JSONB,
    "performedBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StaffAction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TableStatusLog_zoneId_idx" ON "TableStatusLog"("zoneId");

-- CreateIndex
CREATE INDEX "TableStatusLog_createdAt_idx" ON "TableStatusLog"("createdAt");

-- CreateIndex
CREATE INDEX "StaffAction_venueId_idx" ON "StaffAction"("venueId");

-- CreateIndex
CREATE INDEX "StaffAction_zoneId_idx" ON "StaffAction"("zoneId");

-- CreateIndex
CREATE INDEX "Session_zoneId_idx" ON "Session"("zoneId");

-- CreateIndex
CREATE INDEX "Zone_venueId_idx" ON "Zone"("venueId");

-- CreateIndex
CREATE INDEX "Zone_status_idx" ON "Zone"("status");

-- AddForeignKey
ALTER TABLE "TableStatusLog" ADD CONSTRAINT "TableStatusLog_zoneId_fkey" FOREIGN KEY ("zoneId") REFERENCES "Zone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

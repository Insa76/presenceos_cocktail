-- CreateEnum
CREATE TYPE "AlertMuteAction" AS ENUM ('MUTE', 'UNMUTE');

-- CreateTable
CREATE TABLE "AlertMuteLog" (
    "id" TEXT NOT NULL,
    "muteId" TEXT NOT NULL,
    "action" "AlertMuteAction" NOT NULL,
    "performedBy" TEXT,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AlertMuteLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AlertMuteLog_muteId_idx" ON "AlertMuteLog"("muteId");

-- AddForeignKey
ALTER TABLE "AlertMuteLog" ADD CONSTRAINT "AlertMuteLog_muteId_fkey" FOREIGN KEY ("muteId") REFERENCES "VenueAlertMute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

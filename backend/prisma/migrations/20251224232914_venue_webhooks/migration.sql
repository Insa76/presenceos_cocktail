-- CreateEnum
CREATE TYPE "WebhookType" AS ENUM ('SLACK', 'GENERIC');

-- CreateTable
CREATE TABLE "VenueWebhook" (
    "id" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "type" "WebhookType" NOT NULL,
    "url" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VenueWebhook_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VenueWebhook_venueId_idx" ON "VenueWebhook"("venueId");

-- AddForeignKey
ALTER TABLE "VenueWebhook" ADD CONSTRAINT "VenueWebhook_venueId_fkey" FOREIGN KEY ("venueId") REFERENCES "Venue"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

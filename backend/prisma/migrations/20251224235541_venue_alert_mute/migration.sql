-- CreateTable
CREATE TABLE "VenueAlertMute" (
    "id" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "days" INTEGER[],
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VenueAlertMute_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VenueAlertMute_venueId_idx" ON "VenueAlertMute"("venueId");

-- AddForeignKey
ALTER TABLE "VenueAlertMute" ADD CONSTRAINT "VenueAlertMute_venueId_fkey" FOREIGN KEY ("venueId") REFERENCES "Venue"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

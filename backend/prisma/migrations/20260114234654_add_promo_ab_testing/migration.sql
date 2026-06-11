-- CreateTable
CREATE TABLE "PromoExperiment" (
    "id" TEXT NOT NULL,
    "venueId" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "PromoExperiment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PromoVariant" (
    "id" TEXT NOT NULL,
    "experimentId" TEXT NOT NULL,
    "promoType" "PromoType" NOT NULL,
    "promoLabel" TEXT NOT NULL,
    "weight" INTEGER NOT NULL DEFAULT 50,

    CONSTRAINT "PromoVariant_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "PromoExperiment" ADD CONSTRAINT "PromoExperiment_venueId_fkey" FOREIGN KEY ("venueId") REFERENCES "Venue"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PromoExperiment" ADD CONSTRAINT "PromoExperiment_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "MenuItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PromoVariant" ADD CONSTRAINT "PromoVariant_experimentId_fkey" FOREIGN KEY ("experimentId") REFERENCES "PromoExperiment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

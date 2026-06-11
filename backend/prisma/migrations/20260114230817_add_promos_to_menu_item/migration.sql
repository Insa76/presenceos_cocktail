-- CreateEnum
CREATE TYPE "PromoType" AS ENUM ('HAPPY_HOUR', 'TRENDING', 'RECOMMENDED');

-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "promoLabel" TEXT,
ADD COLUMN     "promoType" "PromoType";

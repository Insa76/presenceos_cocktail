-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "promoCTA" JSONB;

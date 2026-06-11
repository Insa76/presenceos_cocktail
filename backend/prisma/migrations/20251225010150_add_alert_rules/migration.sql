/*
  Warnings:

  - You are about to drop the column `config` on the `AlertRule` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `AlertRule` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[venueId,key]` on the table `AlertRule` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `description` to the `AlertRule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `key` to the `AlertRule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `level` to the `AlertRule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `AlertRule` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "AlertRule" DROP CONSTRAINT "AlertRule_venueId_fkey";

-- DropIndex
DROP INDEX "AlertRule_venueId_type_key";

-- AlterTable
ALTER TABLE "AlertRule" DROP COLUMN "config",
DROP COLUMN "type",
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "key" TEXT NOT NULL,
ADD COLUMN     "level" "AlertLevel" NOT NULL,
ADD COLUMN     "threshold" DOUBLE PRECISION,
ADD COLUMN     "title" TEXT NOT NULL,
ADD COLUMN     "windowMin" INTEGER,
ALTER COLUMN "venueId" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "AlertRule_venueId_key_key" ON "AlertRule"("venueId", "key");

-- AddForeignKey
ALTER TABLE "AlertRule" ADD CONSTRAINT "AlertRule_venueId_fkey" FOREIGN KEY ("venueId") REFERENCES "Venue"("id") ON DELETE SET NULL ON UPDATE CASCADE;

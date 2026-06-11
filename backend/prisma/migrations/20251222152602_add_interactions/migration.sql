/*
  Warnings:

  - The values [VIEW,CLICK,ORDER,MESSAGE,PAYMENT] on the enum `InteractionType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `payload` on the `Interaction` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "InteractionType_new" AS ENUM ('VIEW_MENU', 'SELECT_ITEM', 'CALL_WAITER', 'REQUEST_BILL', 'CUSTOM');
ALTER TABLE "Interaction" ALTER COLUMN "type" TYPE "InteractionType_new" USING ("type"::text::"InteractionType_new");
ALTER TYPE "InteractionType" RENAME TO "InteractionType_old";
ALTER TYPE "InteractionType_new" RENAME TO "InteractionType";
DROP TYPE "public"."InteractionType_old";
COMMIT;

-- AlterTable
ALTER TABLE "Interaction" DROP COLUMN "payload",
ADD COLUMN     "metadata" JSONB,
ADD COLUMN     "touchpointId" TEXT,
ADD COLUMN     "zoneId" TEXT;

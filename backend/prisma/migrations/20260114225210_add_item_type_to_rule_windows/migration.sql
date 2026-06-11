/*
  Warnings:

  - Added the required column `type` to the `MenuItem` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "MenuItemType" AS ENUM ('DRINK', 'FOOD');

-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "type" "MenuItemType" NOT NULL;

-- AlterTable
ALTER TABLE "RuleTimeWindow" ADD COLUMN     "appliesToTypes" "MenuItemType"[];

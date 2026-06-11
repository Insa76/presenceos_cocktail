-- CreateTable
CREATE TABLE "RuleTimeWindow" (
    "id" TEXT NOT NULL,
    "ruleId" TEXT NOT NULL,
    "startHour" INTEGER NOT NULL,
    "endHour" INTEGER NOT NULL,
    "featureThreshold" INTEGER NOT NULL,
    "unfeatureThreshold" INTEGER NOT NULL,
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RuleTimeWindow_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "RuleTimeWindow" ADD CONSTRAINT "RuleTimeWindow_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "RuleConfig"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

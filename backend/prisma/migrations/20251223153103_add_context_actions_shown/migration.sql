-- CreateTable
CREATE TABLE "ContextActionShown" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "priority" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContextActionShown_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ContextActionShown_sessionId_action_key" ON "ContextActionShown"("sessionId", "action");

-- AddForeignKey
ALTER TABLE "ContextActionShown" ADD CONSTRAINT "ContextActionShown_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

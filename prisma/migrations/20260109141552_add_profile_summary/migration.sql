-- CreateTable
CREATE TABLE "ProfileSummary" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProfileSummary_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "Problem" ADD COLUMN     "points" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "points" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "skills" TEXT[],
ADD COLUMN     "totalActivityDays" INTEGER NOT NULL DEFAULT 0;

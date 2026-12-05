-- AlterTable
-- Existing rows stay visible (true); new inserts default to false.
ALTER TABLE "products" ADD COLUMN "isVisible" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "products" ALTER COLUMN "isVisible" SET DEFAULT false;

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "ActionType" AS ENUM ('CREATE_CAGAR_BUDAYA', 'UPDATE_CAGAR_BUDAYA', 'DELETE_CAGAR_BUDAYA', 'CREATE_OPK', 'UPDATE_OPK', 'DELETE_OPK', 'CREATE_ADMIN', 'UPDATE_ADMIN', 'DELETE_ADMIN', 'LOGIN', 'LOGOUT');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'ADMIN',
    "phoneNumber" TEXT,
    "officeName" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cagar_budaya" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "heroImage" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "fullDescription" TEXT NOT NULL,
    "youtubeUrl" TEXT,
    "sketchfabUrl" TEXT,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdById" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cagar_budaya_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "opk" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "heroImage" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "fullDescription" TEXT NOT NULL,
    "youtubeUrl" TEXT,
    "sketchfabUrl" TEXT,
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdById" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "opk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gallery_images" (
    "id" UUID NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "cagarBudayaId" UUID,
    "opkId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gallery_images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "activity_logs" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "actionType" "ActionType" NOT NULL,
    "entityType" TEXT,
    "entityId" UUID,
    "description" TEXT,
    "ipAddress" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "activity_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "users_isActive_idx" ON "users"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "cagar_budaya_slug_key" ON "cagar_budaya"("slug");

-- CreateIndex
CREATE INDEX "cagar_budaya_status_idx" ON "cagar_budaya"("status");

-- CreateIndex
CREATE INDEX "cagar_budaya_featured_idx" ON "cagar_budaya"("featured");

-- CreateIndex
CREATE INDEX "cagar_budaya_province_city_idx" ON "cagar_budaya"("province", "city");

-- CreateIndex
CREATE INDEX "cagar_budaya_createdById_idx" ON "cagar_budaya"("createdById");

-- CreateIndex
CREATE UNIQUE INDEX "opk_slug_key" ON "opk"("slug");

-- CreateIndex
CREATE INDEX "opk_status_idx" ON "opk"("status");

-- CreateIndex
CREATE INDEX "opk_featured_idx" ON "opk"("featured");

-- CreateIndex
CREATE INDEX "opk_category_idx" ON "opk"("category");

-- CreateIndex
CREATE INDEX "opk_province_city_idx" ON "opk"("province", "city");

-- CreateIndex
CREATE INDEX "opk_createdById_idx" ON "opk"("createdById");

-- CreateIndex
CREATE INDEX "gallery_images_cagarBudayaId_idx" ON "gallery_images"("cagarBudayaId");

-- CreateIndex
CREATE INDEX "gallery_images_opkId_idx" ON "gallery_images"("opkId");

-- CreateIndex
CREATE INDEX "activity_logs_userId_idx" ON "activity_logs"("userId");

-- CreateIndex
CREATE INDEX "activity_logs_actionType_idx" ON "activity_logs"("actionType");

-- CreateIndex
CREATE INDEX "activity_logs_entityType_entityId_idx" ON "activity_logs"("entityType", "entityId");

-- CreateIndex
CREATE INDEX "activity_logs_createdAt_idx" ON "activity_logs"("createdAt");

-- AddForeignKey
ALTER TABLE "cagar_budaya" ADD CONSTRAINT "cagar_budaya_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "opk" ADD CONSTRAINT "opk_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_images" ADD CONSTRAINT "gallery_images_cagarBudayaId_fkey" FOREIGN KEY ("cagarBudayaId") REFERENCES "cagar_budaya"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_images" ADD CONSTRAINT "gallery_images_opkId_fkey" FOREIGN KEY ("opkId") REFERENCES "opk"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_logs" ADD CONSTRAINT "activity_logs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

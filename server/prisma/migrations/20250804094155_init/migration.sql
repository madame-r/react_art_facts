-- CreateTable
CREATE TABLE "public"."artists" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "full_name" VARCHAR NOT NULL,
    "birth_year" INTEGER,
    "death_year" INTEGER,

    CONSTRAINT "artists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."artworks" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "title" TEXT NOT NULL,
    "creation_date" DATE,
    "museum_id" UUID,
    "description" TEXT,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "artworks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."artworks_artists" (
    "artwork_id" UUID NOT NULL,
    "artist_id" UUID NOT NULL,

    CONSTRAINT "artworks_artists_pkey" PRIMARY KEY ("artwork_id","artist_id")
);

-- CreateTable
CREATE TABLE "public"."artworks_techniques" (
    "artwork_id" UUID NOT NULL,
    "technique_id" INTEGER NOT NULL,

    CONSTRAINT "artworks_techniques_pkey" PRIMARY KEY ("artwork_id","technique_id")
);

-- CreateTable
CREATE TABLE "public"."museums" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "code" VARCHAR NOT NULL,
    "name" VARCHAR NOT NULL,
    "short_name" VARCHAR,
    "logo_url" TEXT,
    "address_line1" TEXT,
    "address_line2" TEXT,
    "postal_code" VARCHAR,
    "locality" VARCHAR,
    "country_code" VARCHAR(2),

    CONSTRAINT "museums_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."techniques" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR NOT NULL,

    CONSTRAINT "techniques_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."users" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "email" VARCHAR(255) NOT NULL,
    "hashed_password" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "roles" JSON DEFAULT '["user"]',
    "failed_attempts" INTEGER DEFAULT 0,
    "locked_until" TIMESTAMP(6),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "museums_code_key" ON "public"."museums"("code");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");

-- AddForeignKey
ALTER TABLE "public"."artworks" ADD CONSTRAINT "artworks_museum_id_fkey" FOREIGN KEY ("museum_id") REFERENCES "public"."museums"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."artworks_artists" ADD CONSTRAINT "artworks_artists_artist_id_fkey" FOREIGN KEY ("artist_id") REFERENCES "public"."artists"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."artworks_artists" ADD CONSTRAINT "artworks_artists_artwork_id_fkey" FOREIGN KEY ("artwork_id") REFERENCES "public"."artworks"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."artworks_techniques" ADD CONSTRAINT "artworks_techniques_artwork_id_fkey" FOREIGN KEY ("artwork_id") REFERENCES "public"."artworks"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."artworks_techniques" ADD CONSTRAINT "artworks_techniques_technique_id_fkey" FOREIGN KEY ("technique_id") REFERENCES "public"."techniques"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

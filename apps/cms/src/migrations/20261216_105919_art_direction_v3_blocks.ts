import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_card_grid_cards_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum_pages_blocks_feature_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum_pages_blocks_feature_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_numbered_items_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_cards_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_numbered_items_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TABLE "pages_blocks_logos_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer
  );
  
  CREATE TABLE "pages_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logos_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"art" "enum_pages_blocks_feature_art" DEFAULT 'wave',
  	"tone" "enum_pages_blocks_feature_tone" DEFAULT 'light',
  	"flip" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_numbered_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"art" "enum_pages_blocks_numbered_items_art"
  );
  
  CREATE TABLE "pages_blocks_numbered_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_numbered" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_numbered_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logos_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"art" "enum__pages_v_blocks_feature_art" DEFAULT 'wave',
  	"tone" "enum__pages_v_blocks_feature_tone" DEFAULT 'light',
  	"flip" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_numbered_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"art" "enum__pages_v_blocks_numbered_items_art",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbered_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_numbered" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbered_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_stats_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD COLUMN "art" "enum_pages_blocks_card_grid_cards_art";
  ALTER TABLE "pages_blocks_card_grid_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_card_grid_locales" ADD COLUMN "lead" varchar;
  ALTER TABLE "pages_blocks_faq_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_cta_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_cta_locales" ADD COLUMN "secondary_label" varchar;
  ALTER TABLE "pages_blocks_cta_locales" ADD COLUMN "secondary_href" varchar;
  ALTER TABLE "_pages_v_blocks_stats_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD COLUMN "art" "enum__pages_v_blocks_card_grid_cards_art";
  ALTER TABLE "_pages_v_blocks_card_grid_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_locales" ADD COLUMN "lead" varchar;
  ALTER TABLE "_pages_v_blocks_faq_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD COLUMN "secondary_label" varchar;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD COLUMN "secondary_href" varchar;
  ALTER TABLE "pages_blocks_logos_items" ADD CONSTRAINT "pages_blocks_logos_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_items" ADD CONSTRAINT "pages_blocks_logos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos" ADD CONSTRAINT "pages_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_locales" ADD CONSTRAINT "pages_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature" ADD CONSTRAINT "pages_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_locales" ADD CONSTRAINT "pages_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered_items" ADD CONSTRAINT "pages_blocks_numbered_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered_items_locales" ADD CONSTRAINT "pages_blocks_numbered_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbered_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered" ADD CONSTRAINT "pages_blocks_numbered_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered_locales" ADD CONSTRAINT "pages_blocks_numbered_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_items" ADD CONSTRAINT "_pages_v_blocks_logos_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_items" ADD CONSTRAINT "_pages_v_blocks_logos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos" ADD CONSTRAINT "_pages_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_locales" ADD CONSTRAINT "_pages_v_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature" ADD CONSTRAINT "_pages_v_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_locales" ADD CONSTRAINT "_pages_v_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered_items" ADD CONSTRAINT "_pages_v_blocks_numbered_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered_items_locales" ADD CONSTRAINT "_pages_v_blocks_numbered_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbered_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered" ADD CONSTRAINT "_pages_v_blocks_numbered_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered_locales" ADD CONSTRAINT "_pages_v_blocks_numbered_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_logos_items_order_idx" ON "pages_blocks_logos_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_items_parent_id_idx" ON "pages_blocks_logos_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_items_logo_idx" ON "pages_blocks_logos_items" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_logos_order_idx" ON "pages_blocks_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_parent_id_idx" ON "pages_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_path_idx" ON "pages_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_logos_locales_locale_parent_id_unique" ON "pages_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_logos_locales_parent_id_idx" ON "pages_blocks_logos_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_order_idx" ON "pages_blocks_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_parent_id_idx" ON "pages_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_path_idx" ON "pages_blocks_feature" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_feature_locales_locale_parent_id_unique" ON "pages_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_feature_locales_parent_id_idx" ON "pages_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbered_items_order_idx" ON "pages_blocks_numbered_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbered_items_parent_id_idx" ON "pages_blocks_numbered_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_numbered_items_locales_locale_parent_id_unique" ON "pages_blocks_numbered_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_numbered_items_locales_parent_id_idx" ON "pages_blocks_numbered_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbered_order_idx" ON "pages_blocks_numbered" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbered_parent_id_idx" ON "pages_blocks_numbered" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbered_path_idx" ON "pages_blocks_numbered" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_numbered_locales_locale_parent_id_unique" ON "pages_blocks_numbered_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_numbered_locales_parent_id_idx" ON "pages_blocks_numbered_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_items_order_idx" ON "_pages_v_blocks_logos_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_items_parent_id_idx" ON "_pages_v_blocks_logos_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_items_logo_idx" ON "_pages_v_blocks_logos_items" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_logos_order_idx" ON "_pages_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_parent_id_idx" ON "_pages_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_path_idx" ON "_pages_v_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_logos_locales_locale_parent_id_unique" ON "_pages_v_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_locales_parent_id_idx" ON "_pages_v_blocks_logos_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_order_idx" ON "_pages_v_blocks_feature" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_parent_id_idx" ON "_pages_v_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_path_idx" ON "_pages_v_blocks_feature" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_locales_locale_parent_id_unique" ON "_pages_v_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_locales_parent_id_idx" ON "_pages_v_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_items_order_idx" ON "_pages_v_blocks_numbered_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbered_items_parent_id_idx" ON "_pages_v_blocks_numbered_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_numbered_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_numbered_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_items_locales_parent_id_idx" ON "_pages_v_blocks_numbered_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_order_idx" ON "_pages_v_blocks_numbered" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbered_parent_id_idx" ON "_pages_v_blocks_numbered" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_path_idx" ON "_pages_v_blocks_numbered" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_numbered_locales_locale_parent_id_unique" ON "_pages_v_blocks_numbered_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_locales_parent_id_idx" ON "_pages_v_blocks_numbered_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_logos_items" CASCADE;
  DROP TABLE "pages_blocks_logos" CASCADE;
  DROP TABLE "pages_blocks_logos_locales" CASCADE;
  DROP TABLE "pages_blocks_feature" CASCADE;
  DROP TABLE "pages_blocks_feature_locales" CASCADE;
  DROP TABLE "pages_blocks_numbered_items" CASCADE;
  DROP TABLE "pages_blocks_numbered_items_locales" CASCADE;
  DROP TABLE "pages_blocks_numbered" CASCADE;
  DROP TABLE "pages_blocks_numbered_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_logos_items" CASCADE;
  DROP TABLE "_pages_v_blocks_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logos_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_feature" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered_items" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered_locales" CASCADE;
  ALTER TABLE "pages_blocks_stats_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_card_grid_cards" DROP COLUMN "art";
  ALTER TABLE "pages_blocks_card_grid_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_card_grid_locales" DROP COLUMN "lead";
  ALTER TABLE "pages_blocks_faq_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_cta_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_cta_locales" DROP COLUMN "secondary_label";
  ALTER TABLE "pages_blocks_cta_locales" DROP COLUMN "secondary_href";
  ALTER TABLE "_pages_v_blocks_stats_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DROP COLUMN "art";
  ALTER TABLE "_pages_v_blocks_card_grid_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_card_grid_locales" DROP COLUMN "lead";
  ALTER TABLE "_pages_v_blocks_faq_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_cta_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_cta_locales" DROP COLUMN "secondary_label";
  ALTER TABLE "_pages_v_blocks_cta_locales" DROP COLUMN "secondary_href";
  DROP TYPE "public"."enum_pages_blocks_card_grid_cards_art";
  DROP TYPE "public"."enum_pages_blocks_feature_art";
  DROP TYPE "public"."enum_pages_blocks_feature_tone";
  DROP TYPE "public"."enum_pages_blocks_numbered_items_art";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_cards_art";
  DROP TYPE "public"."enum__pages_v_blocks_feature_art";
  DROP TYPE "public"."enum__pages_v_blocks_feature_tone";
  DROP TYPE "public"."enum__pages_v_blocks_numbered_items_art";`)
}

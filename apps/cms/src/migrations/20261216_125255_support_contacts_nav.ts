import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_contacts_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contacts_items_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"anchor" varchar,
  	"phone" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "pages_blocks_contacts_items_locales" (
  	"text" varchar,
  	"hours" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contacts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contacts_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contacts_items_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"anchor" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contacts_items_locales" (
  	"text" varchar,
  	"hours" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contacts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages" ADD COLUMN "nav_highlight" boolean DEFAULT false;
  ALTER TABLE "_pages_v" ADD COLUMN "version_nav_highlight" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_contacts_items_links" ADD CONSTRAINT "pages_blocks_contacts_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contacts_items_links_locales" ADD CONSTRAINT "pages_blocks_contacts_items_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contacts_items_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contacts_items" ADD CONSTRAINT "pages_blocks_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contacts_items_locales" ADD CONSTRAINT "pages_blocks_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contacts" ADD CONSTRAINT "pages_blocks_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contacts_locales" ADD CONSTRAINT "pages_blocks_contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts_items_links" ADD CONSTRAINT "_pages_v_blocks_contacts_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts_items_links_locales" ADD CONSTRAINT "_pages_v_blocks_contacts_items_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contacts_items_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts_items" ADD CONSTRAINT "_pages_v_blocks_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts_items_locales" ADD CONSTRAINT "_pages_v_blocks_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts" ADD CONSTRAINT "_pages_v_blocks_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contacts_locales" ADD CONSTRAINT "_pages_v_blocks_contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_contacts_items_links_order_idx" ON "pages_blocks_contacts_items_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_contacts_items_links_parent_id_idx" ON "pages_blocks_contacts_items_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contacts_items_links_locales_locale_parent_id_u" ON "pages_blocks_contacts_items_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contacts_items_links_locales_parent_id_idx" ON "pages_blocks_contacts_items_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contacts_items_order_idx" ON "pages_blocks_contacts_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_contacts_items_parent_id_idx" ON "pages_blocks_contacts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_contacts_items_locales_locale_parent_id_unique" ON "pages_blocks_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contacts_items_locales_parent_id_idx" ON "pages_blocks_contacts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contacts_order_idx" ON "pages_blocks_contacts" USING btree ("_order");
  CREATE INDEX "pages_blocks_contacts_parent_id_idx" ON "pages_blocks_contacts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contacts_path_idx" ON "pages_blocks_contacts" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contacts_locales_locale_parent_id_unique" ON "pages_blocks_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contacts_locales_parent_id_idx" ON "pages_blocks_contacts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_items_links_order_idx" ON "_pages_v_blocks_contacts_items_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contacts_items_links_parent_id_idx" ON "_pages_v_blocks_contacts_items_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contacts_items_links_locales_locale_parent_i" ON "_pages_v_blocks_contacts_items_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_items_links_locales_parent_id_idx" ON "_pages_v_blocks_contacts_items_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_items_order_idx" ON "_pages_v_blocks_contacts_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contacts_items_parent_id_idx" ON "_pages_v_blocks_contacts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_contacts_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_items_locales_parent_id_idx" ON "_pages_v_blocks_contacts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_order_idx" ON "_pages_v_blocks_contacts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contacts_parent_id_idx" ON "_pages_v_blocks_contacts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_path_idx" ON "_pages_v_blocks_contacts" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_contacts_locales_locale_parent_id_unique" ON "_pages_v_blocks_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contacts_locales_parent_id_idx" ON "_pages_v_blocks_contacts_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_contacts_items_links" CASCADE;
  DROP TABLE "pages_blocks_contacts_items_links_locales" CASCADE;
  DROP TABLE "pages_blocks_contacts_items" CASCADE;
  DROP TABLE "pages_blocks_contacts_items_locales" CASCADE;
  DROP TABLE "pages_blocks_contacts" CASCADE;
  DROP TABLE "pages_blocks_contacts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts_items_links" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts_items_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts_items" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts" CASCADE;
  DROP TABLE "_pages_v_blocks_contacts_locales" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "nav_highlight";
  ALTER TABLE "_pages_v" DROP COLUMN "version_nav_highlight";`)
}

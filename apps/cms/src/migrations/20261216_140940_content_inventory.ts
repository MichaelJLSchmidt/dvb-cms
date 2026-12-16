import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_split_image_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_gallery_display" AS ENUM('slider', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_posts_categories" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum_pages_template" AS ENUM('empty', 'standard', 'service', 'campaign', 'insights', 'legal');
  CREATE TYPE "public"."enum__pages_v_blocks_split_image_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_display" AS ENUM('slider', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_posts_categories" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum__pages_v_version_template" AS ENUM('empty', 'standard', 'service', 'campaign', 'insights', 'legal');
  CREATE TYPE "public"."enum_posts_blocks_hero_variant" AS ENUM('dawn', 'night', 'paper');
  CREATE TYPE "public"."enum_posts_blocks_split_image_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_posts_blocks_gallery_display" AS ENUM('slider', 'grid');
  CREATE TYPE "public"."enum_posts_blocks_card_grid_cards_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum_posts_blocks_feature_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum_posts_blocks_feature_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_posts_blocks_numbered_items_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum_posts_blocks_posts_categories" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum_posts_category" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_variant" AS ENUM('dawn', 'night', 'paper');
  CREATE TYPE "public"."enum__posts_v_blocks_split_image_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_display" AS ENUM('slider', 'grid');
  CREATE TYPE "public"."enum__posts_v_blocks_card_grid_cards_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__posts_v_blocks_numbered_items_art" AS ENUM('rings', 'bars', 'nodes', 'wave', 'steps');
  CREATE TYPE "public"."enum__posts_v_blocks_posts_categories" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum__posts_v_version_category" AS ENUM('news', 'referenz', 'produkt', 'fachbeitrag');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('de', 'fr');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TABLE "pages_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"image_id" integer,
  	"image_side" "enum_pages_blocks_split_image_side" DEFAULT 'right',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_split_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display" "enum_pages_blocks_gallery_display" DEFAULT 'slider',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"author" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_posts_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_posts_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"show_filter" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_posts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_downloads_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"image_id" integer,
  	"image_side" "enum__pages_v_blocks_split_image_side" DEFAULT 'right',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_split_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"display" "enum__pages_v_blocks_gallery_display" DEFAULT 'slider',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"author" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_posts_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_posts_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"show_filter" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_posts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_downloads_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_posts_blocks_hero_variant" DEFAULT 'dawn',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"tags" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"image_id" integer,
  	"image_side" "enum_posts_blocks_split_image_side" DEFAULT 'right',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_split_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display" "enum_posts_blocks_gallery_display" DEFAULT 'slider',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"author" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"art" "enum_posts_blocks_card_grid_cards_art",
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_card_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"art" "enum_posts_blocks_feature_art" DEFAULT 'wave',
  	"tone" "enum_posts_blocks_feature_tone" DEFAULT 'light',
  	"flip" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_feature_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_numbered_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"art" "enum_posts_blocks_numbered_items_art"
  );
  
  CREATE TABLE "posts_blocks_numbered_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_numbered" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_numbered_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "posts_blocks_stats_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_story_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_story_steps_locales" (
  	"title" varchar,
  	"text" varchar,
  	"nodes" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_story_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_logos_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer
  );
  
  CREATE TABLE "posts_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_logos_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"customer" varchar,
  	"logo_id" integer,
  	"body_html" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_reference_locales" (
  	"quote" varchar,
  	"author" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_posts_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_posts_blocks_posts_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"show_filter" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_posts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_job_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_job_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_job_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_job_teaser_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_filter" boolean DEFAULT true,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_team_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_contacts_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_contacts_items_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"anchor" varchar,
  	"phone" varchar,
  	"email" varchar
  );
  
  CREATE TABLE "posts_blocks_contacts_items_locales" (
  	"text" varchar,
  	"hours" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_contacts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_downloads_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_cta_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"category" "enum_posts_category" DEFAULT 'news',
  	"date" timestamp(3) with time zone,
  	"customer" varchar,
  	"translate_to_french" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"branches_id" integer,
  	"files_id" integer
  );
  
  CREATE TABLE "_posts_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__posts_v_blocks_hero_variant" DEFAULT 'dawn',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"tags" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_locales" (
  	"heading" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body_html" varchar,
  	"image_id" integer,
  	"image_side" "enum__posts_v_blocks_split_image_side" DEFAULT 'right',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_split_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_media_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_items_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"display" "enum__posts_v_blocks_gallery_display" DEFAULT 'slider',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_video_locales" (
  	"heading" varchar,
  	"url" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"author" varchar,
  	"image_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_quote_locales" (
  	"quote" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"art" "enum__posts_v_blocks_card_grid_cards_art",
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_card_grid_cards_locales" (
  	"title" varchar,
  	"text" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_card_grid_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"art" "enum__posts_v_blocks_feature_art" DEFAULT 'wave',
  	"tone" "enum__posts_v_blocks_feature_tone" DEFAULT 'light',
  	"flip" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_feature_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_numbered_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"art" "enum__posts_v_blocks_numbered_items_art",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_numbered_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_numbered" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_numbered_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stats_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_story_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_story_steps_locales" (
  	"title" varchar,
  	"text" varchar,
  	"nodes" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_story_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_logos_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"logo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_logos_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer" varchar,
  	"logo_id" integer,
  	"body_html" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_reference_locales" (
  	"quote" varchar,
  	"author" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_posts_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__posts_v_blocks_posts_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 3,
  	"show_filter" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_posts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_job_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_job_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_job_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_job_teaser_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_team_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_filter" boolean DEFAULT true,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_team_grid_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"person_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contact_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_contacts_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contacts_items_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"anchor" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contacts_items_locales" (
  	"text" varchar,
  	"hours" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contacts_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_form_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_downloads_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_cta_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_image_id" integer,
  	"version_category" "enum__posts_v_version_category" DEFAULT 'news',
  	"version_date" timestamp(3) with time zone,
  	"version_customer" varchar,
  	"version_translate_to_french" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"branches_id" integer,
  	"files_id" integer
  );
  
  CREATE TABLE "files" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "files_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_checkbox_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message_locales" (
  	"message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select_options_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar
  );
  
  CREATE TABLE "forms_emails_locales" (
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"redirect_url" varchar,
  	"confirmation_message_html" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_locales" (
  	"submit_button_label" varchar,
  	"confirmation_message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages" ADD COLUMN "template" "enum_pages_template" DEFAULT 'standard';
  ALTER TABLE "pages" ADD COLUMN "parent_id" integer;
  ALTER TABLE "pages" ADD COLUMN "show_in_footer" boolean DEFAULT false;
  ALTER TABLE "pages_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "pages_rels" ADD COLUMN "files_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_template" "enum__pages_v_version_template" DEFAULT 'standard';
  ALTER TABLE "_pages_v" ADD COLUMN "version_parent_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_show_in_footer" boolean DEFAULT false;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "files_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "files_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "forms_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "form_submissions_id" integer;
  ALTER TABLE "pages_blocks_split" ADD CONSTRAINT "pages_blocks_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_split" ADD CONSTRAINT "pages_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_split_locales" ADD CONSTRAINT "pages_blocks_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items" ADD CONSTRAINT "pages_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items" ADD CONSTRAINT "pages_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_items_locales" ADD CONSTRAINT "pages_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_locales" ADD CONSTRAINT "pages_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video_locales" ADD CONSTRAINT "pages_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote" ADD CONSTRAINT "pages_blocks_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote" ADD CONSTRAINT "pages_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote_locales" ADD CONSTRAINT "pages_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_posts_categories" ADD CONSTRAINT "pages_blocks_posts_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_posts" ADD CONSTRAINT "pages_blocks_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_posts_locales" ADD CONSTRAINT "pages_blocks_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form" ADD CONSTRAINT "pages_blocks_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form" ADD CONSTRAINT "pages_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_locales" ADD CONSTRAINT "pages_blocks_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads" ADD CONSTRAINT "pages_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_locales" ADD CONSTRAINT "pages_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_split" ADD CONSTRAINT "_pages_v_blocks_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_split" ADD CONSTRAINT "_pages_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_split_locales" ADD CONSTRAINT "_pages_v_blocks_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items" ADD CONSTRAINT "_pages_v_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items" ADD CONSTRAINT "_pages_v_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_items_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_locales" ADD CONSTRAINT "_pages_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video_locales" ADD CONSTRAINT "_pages_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote" ADD CONSTRAINT "_pages_v_blocks_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote" ADD CONSTRAINT "_pages_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote_locales" ADD CONSTRAINT "_pages_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_posts_categories" ADD CONSTRAINT "_pages_v_blocks_posts_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_posts" ADD CONSTRAINT "_pages_v_blocks_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_posts_locales" ADD CONSTRAINT "_pages_v_blocks_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form" ADD CONSTRAINT "_pages_v_blocks_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form" ADD CONSTRAINT "_pages_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_locales" ADD CONSTRAINT "_pages_v_blocks_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads" ADD CONSTRAINT "_pages_v_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_locales" ADD CONSTRAINT "_pages_v_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero_locales" ADD CONSTRAINT "posts_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text" ADD CONSTRAINT "posts_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_locales" ADD CONSTRAINT "posts_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_split" ADD CONSTRAINT "posts_blocks_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_split" ADD CONSTRAINT "posts_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_split_locales" ADD CONSTRAINT "posts_blocks_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_media" ADD CONSTRAINT "posts_blocks_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_media" ADD CONSTRAINT "posts_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_media_locales" ADD CONSTRAINT "posts_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_items" ADD CONSTRAINT "posts_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_items" ADD CONSTRAINT "posts_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_items_locales" ADD CONSTRAINT "posts_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_locales" ADD CONSTRAINT "posts_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_video" ADD CONSTRAINT "posts_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_video" ADD CONSTRAINT "posts_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_video_locales" ADD CONSTRAINT "posts_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_quote" ADD CONSTRAINT "posts_blocks_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_quote" ADD CONSTRAINT "posts_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_quote_locales" ADD CONSTRAINT "posts_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_card_grid_cards" ADD CONSTRAINT "posts_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_card_grid_cards" ADD CONSTRAINT "posts_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_card_grid_cards_locales" ADD CONSTRAINT "posts_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_card_grid" ADD CONSTRAINT "posts_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_card_grid_locales" ADD CONSTRAINT "posts_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature" ADD CONSTRAINT "posts_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_locales" ADD CONSTRAINT "posts_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_numbered_items" ADD CONSTRAINT "posts_blocks_numbered_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_numbered_items_locales" ADD CONSTRAINT "posts_blocks_numbered_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_numbered_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_numbered" ADD CONSTRAINT "posts_blocks_numbered_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_numbered_locales" ADD CONSTRAINT "posts_blocks_numbered_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats_items" ADD CONSTRAINT "posts_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats_items_locales" ADD CONSTRAINT "posts_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats" ADD CONSTRAINT "posts_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stats_locales" ADD CONSTRAINT "posts_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_items" ADD CONSTRAINT "posts_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_items_locales" ADD CONSTRAINT "posts_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq" ADD CONSTRAINT "posts_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_locales" ADD CONSTRAINT "posts_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_story_steps" ADD CONSTRAINT "posts_blocks_story_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_story_steps_locales" ADD CONSTRAINT "posts_blocks_story_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_story_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_story" ADD CONSTRAINT "posts_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_story_locales" ADD CONSTRAINT "posts_blocks_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos_items" ADD CONSTRAINT "posts_blocks_logos_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos_items" ADD CONSTRAINT "posts_blocks_logos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos" ADD CONSTRAINT "posts_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos_locales" ADD CONSTRAINT "posts_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_reference" ADD CONSTRAINT "posts_blocks_reference_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_reference" ADD CONSTRAINT "posts_blocks_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_reference_locales" ADD CONSTRAINT "posts_blocks_reference_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_reference"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_posts_categories" ADD CONSTRAINT "posts_blocks_posts_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_posts" ADD CONSTRAINT "posts_blocks_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_posts_locales" ADD CONSTRAINT "posts_blocks_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_job_list" ADD CONSTRAINT "posts_blocks_job_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_job_list_locales" ADD CONSTRAINT "posts_blocks_job_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_job_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_job_teaser" ADD CONSTRAINT "posts_blocks_job_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_job_teaser_locales" ADD CONSTRAINT "posts_blocks_job_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_job_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_team_grid" ADD CONSTRAINT "posts_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_team_grid_locales" ADD CONSTRAINT "posts_blocks_team_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_team_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact" ADD CONSTRAINT "posts_blocks_contact_person_id_team_members_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact" ADD CONSTRAINT "posts_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_locales" ADD CONSTRAINT "posts_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts_items_links" ADD CONSTRAINT "posts_blocks_contacts_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts_items_links_locales" ADD CONSTRAINT "posts_blocks_contacts_items_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contacts_items_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts_items" ADD CONSTRAINT "posts_blocks_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts_items_locales" ADD CONSTRAINT "posts_blocks_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts" ADD CONSTRAINT "posts_blocks_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contacts_locales" ADD CONSTRAINT "posts_blocks_contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_form" ADD CONSTRAINT "posts_blocks_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_form" ADD CONSTRAINT "posts_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_form_locales" ADD CONSTRAINT "posts_blocks_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_downloads" ADD CONSTRAINT "posts_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_downloads_locales" ADD CONSTRAINT "posts_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta" ADD CONSTRAINT "posts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta_locales" ADD CONSTRAINT "posts_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_branches_fk" FOREIGN KEY ("branches_id") REFERENCES "public"."branches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_files_fk" FOREIGN KEY ("files_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero_locales" ADD CONSTRAINT "_posts_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text" ADD CONSTRAINT "_posts_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_locales" ADD CONSTRAINT "_posts_v_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_split" ADD CONSTRAINT "_posts_v_blocks_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_split" ADD CONSTRAINT "_posts_v_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_split_locales" ADD CONSTRAINT "_posts_v_blocks_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_media" ADD CONSTRAINT "_posts_v_blocks_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_media" ADD CONSTRAINT "_posts_v_blocks_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_media_locales" ADD CONSTRAINT "_posts_v_blocks_media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_items" ADD CONSTRAINT "_posts_v_blocks_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_items" ADD CONSTRAINT "_posts_v_blocks_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_items_locales" ADD CONSTRAINT "_posts_v_blocks_gallery_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_locales" ADD CONSTRAINT "_posts_v_blocks_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video" ADD CONSTRAINT "_posts_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video" ADD CONSTRAINT "_posts_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video_locales" ADD CONSTRAINT "_posts_v_blocks_video_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_video"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_quote" ADD CONSTRAINT "_posts_v_blocks_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_quote" ADD CONSTRAINT "_posts_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_quote_locales" ADD CONSTRAINT "_posts_v_blocks_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_card_grid_cards" ADD CONSTRAINT "_posts_v_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_card_grid_cards" ADD CONSTRAINT "_posts_v_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_card_grid_cards_locales" ADD CONSTRAINT "_posts_v_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_card_grid" ADD CONSTRAINT "_posts_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_card_grid_locales" ADD CONSTRAINT "_posts_v_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature" ADD CONSTRAINT "_posts_v_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_locales" ADD CONSTRAINT "_posts_v_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_numbered_items" ADD CONSTRAINT "_posts_v_blocks_numbered_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_numbered_items_locales" ADD CONSTRAINT "_posts_v_blocks_numbered_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_numbered_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_numbered" ADD CONSTRAINT "_posts_v_blocks_numbered_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_numbered_locales" ADD CONSTRAINT "_posts_v_blocks_numbered_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_numbered"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats_items" ADD CONSTRAINT "_posts_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats_items_locales" ADD CONSTRAINT "_posts_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats" ADD CONSTRAINT "_posts_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stats_locales" ADD CONSTRAINT "_posts_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_items" ADD CONSTRAINT "_posts_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_items_locales" ADD CONSTRAINT "_posts_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq" ADD CONSTRAINT "_posts_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_locales" ADD CONSTRAINT "_posts_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_story_steps" ADD CONSTRAINT "_posts_v_blocks_story_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_story_steps_locales" ADD CONSTRAINT "_posts_v_blocks_story_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_story_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_story" ADD CONSTRAINT "_posts_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_story_locales" ADD CONSTRAINT "_posts_v_blocks_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos_items" ADD CONSTRAINT "_posts_v_blocks_logos_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos_items" ADD CONSTRAINT "_posts_v_blocks_logos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos" ADD CONSTRAINT "_posts_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos_locales" ADD CONSTRAINT "_posts_v_blocks_logos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reference" ADD CONSTRAINT "_posts_v_blocks_reference_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reference" ADD CONSTRAINT "_posts_v_blocks_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reference_locales" ADD CONSTRAINT "_posts_v_blocks_reference_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_reference"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_posts_categories" ADD CONSTRAINT "_posts_v_blocks_posts_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_posts" ADD CONSTRAINT "_posts_v_blocks_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_posts_locales" ADD CONSTRAINT "_posts_v_blocks_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_job_list" ADD CONSTRAINT "_posts_v_blocks_job_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_job_list_locales" ADD CONSTRAINT "_posts_v_blocks_job_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_job_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_job_teaser" ADD CONSTRAINT "_posts_v_blocks_job_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_job_teaser_locales" ADD CONSTRAINT "_posts_v_blocks_job_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_job_teaser"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_team_grid" ADD CONSTRAINT "_posts_v_blocks_team_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_team_grid_locales" ADD CONSTRAINT "_posts_v_blocks_team_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_team_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact" ADD CONSTRAINT "_posts_v_blocks_contact_person_id_team_members_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact" ADD CONSTRAINT "_posts_v_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_locales" ADD CONSTRAINT "_posts_v_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts_items_links" ADD CONSTRAINT "_posts_v_blocks_contacts_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts_items_links_locales" ADD CONSTRAINT "_posts_v_blocks_contacts_items_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contacts_items_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts_items" ADD CONSTRAINT "_posts_v_blocks_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts_items_locales" ADD CONSTRAINT "_posts_v_blocks_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts" ADD CONSTRAINT "_posts_v_blocks_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contacts_locales" ADD CONSTRAINT "_posts_v_blocks_contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_form" ADD CONSTRAINT "_posts_v_blocks_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_form" ADD CONSTRAINT "_posts_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_form_locales" ADD CONSTRAINT "_posts_v_blocks_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_downloads" ADD CONSTRAINT "_posts_v_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_downloads_locales" ADD CONSTRAINT "_posts_v_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta" ADD CONSTRAINT "_posts_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta_locales" ADD CONSTRAINT "_posts_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_branches_fk" FOREIGN KEY ("branches_id") REFERENCES "public"."branches"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_files_fk" FOREIGN KEY ("files_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "files_locales" ADD CONSTRAINT "files_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox_locales" ADD CONSTRAINT "forms_blocks_checkbox_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_checkbox"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email_locales" ADD CONSTRAINT "forms_blocks_email_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_email"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message_locales" ADD CONSTRAINT "forms_blocks_message_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_message"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number_locales" ADD CONSTRAINT "forms_blocks_number_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_number"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options_locales" ADD CONSTRAINT "forms_blocks_select_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_locales" ADD CONSTRAINT "forms_blocks_select_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text_locales" ADD CONSTRAINT "forms_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea_locales" ADD CONSTRAINT "forms_blocks_textarea_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_textarea"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails_locales" ADD CONSTRAINT "forms_emails_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_emails"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_locales" ADD CONSTRAINT "forms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_split_order_idx" ON "pages_blocks_split" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_parent_id_idx" ON "pages_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_path_idx" ON "pages_blocks_split" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_image_idx" ON "pages_blocks_split" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_split_locales_locale_parent_id_unique" ON "pages_blocks_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_split_locales_parent_id_idx" ON "pages_blocks_split_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_items_order_idx" ON "pages_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_items_parent_id_idx" ON "pages_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_items_image_idx" ON "pages_blocks_gallery_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_gallery_items_locales_locale_parent_id_unique" ON "pages_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_items_locales_parent_id_idx" ON "pages_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_gallery_locales_locale_parent_id_unique" ON "pages_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_locales_parent_id_idx" ON "pages_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "pages_blocks_video_locales_locale_parent_id_unique" ON "pages_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_video_locales_parent_id_idx" ON "pages_blocks_video_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_order_idx" ON "pages_blocks_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_parent_id_idx" ON "pages_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_path_idx" ON "pages_blocks_quote" USING btree ("_path");
  CREATE INDEX "pages_blocks_quote_image_idx" ON "pages_blocks_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_quote_locales_locale_parent_id_unique" ON "pages_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_quote_locales_parent_id_idx" ON "pages_blocks_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_posts_categories_order_idx" ON "pages_blocks_posts_categories" USING btree ("order");
  CREATE INDEX "pages_blocks_posts_categories_parent_idx" ON "pages_blocks_posts_categories" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_posts_order_idx" ON "pages_blocks_posts" USING btree ("_order");
  CREATE INDEX "pages_blocks_posts_parent_id_idx" ON "pages_blocks_posts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_posts_path_idx" ON "pages_blocks_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_posts_locales_locale_parent_id_unique" ON "pages_blocks_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_posts_locales_parent_id_idx" ON "pages_blocks_posts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_order_idx" ON "pages_blocks_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_parent_id_idx" ON "pages_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_path_idx" ON "pages_blocks_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_form_idx" ON "pages_blocks_form" USING btree ("form_id");
  CREATE UNIQUE INDEX "pages_blocks_form_locales_locale_parent_id_unique" ON "pages_blocks_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_form_locales_parent_id_idx" ON "pages_blocks_form_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_order_idx" ON "pages_blocks_downloads" USING btree ("_order");
  CREATE INDEX "pages_blocks_downloads_parent_id_idx" ON "pages_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_path_idx" ON "pages_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_downloads_locales_locale_parent_id_unique" ON "pages_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_downloads_locales_parent_id_idx" ON "pages_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_split_order_idx" ON "_pages_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_split_parent_id_idx" ON "_pages_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_split_path_idx" ON "_pages_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_split_image_idx" ON "_pages_v_blocks_split" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_split_locales_locale_parent_id_unique" ON "_pages_v_blocks_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_split_locales_parent_id_idx" ON "_pages_v_blocks_split_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_order_idx" ON "_pages_v_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_items_parent_id_idx" ON "_pages_v_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_image_idx" ON "_pages_v_blocks_gallery_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_items_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_items_locales_parent_id_idx" ON "_pages_v_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_gallery_locales_locale_parent_id_unique" ON "_pages_v_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_locales_parent_id_idx" ON "_pages_v_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_video_locales_locale_parent_id_unique" ON "_pages_v_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_video_locales_parent_id_idx" ON "_pages_v_blocks_video_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_order_idx" ON "_pages_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_parent_id_idx" ON "_pages_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_path_idx" ON "_pages_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quote_image_idx" ON "_pages_v_blocks_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quote_locales_locale_parent_id_unique" ON "_pages_v_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_locales_parent_id_idx" ON "_pages_v_blocks_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_posts_categories_order_idx" ON "_pages_v_blocks_posts_categories" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_posts_categories_parent_idx" ON "_pages_v_blocks_posts_categories" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_posts_order_idx" ON "_pages_v_blocks_posts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_posts_parent_id_idx" ON "_pages_v_blocks_posts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_posts_path_idx" ON "_pages_v_blocks_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_posts_locales_locale_parent_id_unique" ON "_pages_v_blocks_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_posts_locales_parent_id_idx" ON "_pages_v_blocks_posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_order_idx" ON "_pages_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_parent_id_idx" ON "_pages_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_path_idx" ON "_pages_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_form_idx" ON "_pages_v_blocks_form" USING btree ("form_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_form_locales_locale_parent_id_unique" ON "_pages_v_blocks_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_form_locales_parent_id_idx" ON "_pages_v_blocks_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_order_idx" ON "_pages_v_blocks_downloads" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_downloads_parent_id_idx" ON "_pages_v_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_path_idx" ON "_pages_v_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_downloads_locales_locale_parent_id_unique" ON "_pages_v_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_locales_parent_id_idx" ON "_pages_v_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_order_idx" ON "posts_blocks_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_parent_id_idx" ON "posts_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_path_idx" ON "posts_blocks_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_hero_locales_locale_parent_id_unique" ON "posts_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_hero_locales_parent_id_idx" ON "posts_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_order_idx" ON "posts_blocks_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_parent_id_idx" ON "posts_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_path_idx" ON "posts_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_text_locales_locale_parent_id_unique" ON "posts_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_text_locales_parent_id_idx" ON "posts_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_split_order_idx" ON "posts_blocks_split" USING btree ("_order");
  CREATE INDEX "posts_blocks_split_parent_id_idx" ON "posts_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_split_path_idx" ON "posts_blocks_split" USING btree ("_path");
  CREATE INDEX "posts_blocks_split_image_idx" ON "posts_blocks_split" USING btree ("image_id");
  CREATE UNIQUE INDEX "posts_blocks_split_locales_locale_parent_id_unique" ON "posts_blocks_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_split_locales_parent_id_idx" ON "posts_blocks_split_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_media_order_idx" ON "posts_blocks_media" USING btree ("_order");
  CREATE INDEX "posts_blocks_media_parent_id_idx" ON "posts_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_media_path_idx" ON "posts_blocks_media" USING btree ("_path");
  CREATE INDEX "posts_blocks_media_image_idx" ON "posts_blocks_media" USING btree ("image_id");
  CREATE UNIQUE INDEX "posts_blocks_media_locales_locale_parent_id_unique" ON "posts_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_media_locales_parent_id_idx" ON "posts_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_items_order_idx" ON "posts_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_items_parent_id_idx" ON "posts_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_items_image_idx" ON "posts_blocks_gallery_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "posts_blocks_gallery_items_locales_locale_parent_id_unique" ON "posts_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_gallery_items_locales_parent_id_idx" ON "posts_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_gallery_locales_locale_parent_id_unique" ON "posts_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_gallery_locales_parent_id_idx" ON "posts_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_video_order_idx" ON "posts_blocks_video" USING btree ("_order");
  CREATE INDEX "posts_blocks_video_parent_id_idx" ON "posts_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_video_path_idx" ON "posts_blocks_video" USING btree ("_path");
  CREATE INDEX "posts_blocks_video_poster_idx" ON "posts_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "posts_blocks_video_locales_locale_parent_id_unique" ON "posts_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_video_locales_parent_id_idx" ON "posts_blocks_video_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_quote_order_idx" ON "posts_blocks_quote" USING btree ("_order");
  CREATE INDEX "posts_blocks_quote_parent_id_idx" ON "posts_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_quote_path_idx" ON "posts_blocks_quote" USING btree ("_path");
  CREATE INDEX "posts_blocks_quote_image_idx" ON "posts_blocks_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "posts_blocks_quote_locales_locale_parent_id_unique" ON "posts_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_quote_locales_parent_id_idx" ON "posts_blocks_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_card_grid_cards_order_idx" ON "posts_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_card_grid_cards_parent_id_idx" ON "posts_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_card_grid_cards_image_idx" ON "posts_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "posts_blocks_card_grid_cards_locales_locale_parent_id_unique" ON "posts_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_card_grid_cards_locales_parent_id_idx" ON "posts_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_card_grid_order_idx" ON "posts_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_card_grid_parent_id_idx" ON "posts_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_card_grid_path_idx" ON "posts_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_card_grid_locales_locale_parent_id_unique" ON "posts_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_card_grid_locales_parent_id_idx" ON "posts_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_order_idx" ON "posts_blocks_feature" USING btree ("_order");
  CREATE INDEX "posts_blocks_feature_parent_id_idx" ON "posts_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_path_idx" ON "posts_blocks_feature" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_feature_locales_locale_parent_id_unique" ON "posts_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_feature_locales_parent_id_idx" ON "posts_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_numbered_items_order_idx" ON "posts_blocks_numbered_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_numbered_items_parent_id_idx" ON "posts_blocks_numbered_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_numbered_items_locales_locale_parent_id_unique" ON "posts_blocks_numbered_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_numbered_items_locales_parent_id_idx" ON "posts_blocks_numbered_items_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_numbered_order_idx" ON "posts_blocks_numbered" USING btree ("_order");
  CREATE INDEX "posts_blocks_numbered_parent_id_idx" ON "posts_blocks_numbered" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_numbered_path_idx" ON "posts_blocks_numbered" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_numbered_locales_locale_parent_id_unique" ON "posts_blocks_numbered_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_numbered_locales_parent_id_idx" ON "posts_blocks_numbered_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stats_items_order_idx" ON "posts_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_stats_items_parent_id_idx" ON "posts_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_stats_items_locales_locale_parent_id_unique" ON "posts_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_stats_items_locales_parent_id_idx" ON "posts_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stats_order_idx" ON "posts_blocks_stats" USING btree ("_order");
  CREATE INDEX "posts_blocks_stats_parent_id_idx" ON "posts_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stats_path_idx" ON "posts_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_stats_locales_locale_parent_id_unique" ON "posts_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_stats_locales_parent_id_idx" ON "posts_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_items_order_idx" ON "posts_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_items_parent_id_idx" ON "posts_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_faq_items_locales_locale_parent_id_unique" ON "posts_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_faq_items_locales_parent_id_idx" ON "posts_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_order_idx" ON "posts_blocks_faq" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_parent_id_idx" ON "posts_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_path_idx" ON "posts_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_faq_locales_locale_parent_id_unique" ON "posts_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_faq_locales_parent_id_idx" ON "posts_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_story_steps_order_idx" ON "posts_blocks_story_steps" USING btree ("_order");
  CREATE INDEX "posts_blocks_story_steps_parent_id_idx" ON "posts_blocks_story_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_story_steps_locales_locale_parent_id_unique" ON "posts_blocks_story_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_story_steps_locales_parent_id_idx" ON "posts_blocks_story_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_story_order_idx" ON "posts_blocks_story" USING btree ("_order");
  CREATE INDEX "posts_blocks_story_parent_id_idx" ON "posts_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_story_path_idx" ON "posts_blocks_story" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_story_locales_locale_parent_id_unique" ON "posts_blocks_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_story_locales_parent_id_idx" ON "posts_blocks_story_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logos_items_order_idx" ON "posts_blocks_logos_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_logos_items_parent_id_idx" ON "posts_blocks_logos_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logos_items_logo_idx" ON "posts_blocks_logos_items" USING btree ("logo_id");
  CREATE INDEX "posts_blocks_logos_order_idx" ON "posts_blocks_logos" USING btree ("_order");
  CREATE INDEX "posts_blocks_logos_parent_id_idx" ON "posts_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logos_path_idx" ON "posts_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_logos_locales_locale_parent_id_unique" ON "posts_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_logos_locales_parent_id_idx" ON "posts_blocks_logos_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_reference_order_idx" ON "posts_blocks_reference" USING btree ("_order");
  CREATE INDEX "posts_blocks_reference_parent_id_idx" ON "posts_blocks_reference" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_reference_path_idx" ON "posts_blocks_reference" USING btree ("_path");
  CREATE INDEX "posts_blocks_reference_logo_idx" ON "posts_blocks_reference" USING btree ("logo_id");
  CREATE UNIQUE INDEX "posts_blocks_reference_locales_locale_parent_id_unique" ON "posts_blocks_reference_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_reference_locales_parent_id_idx" ON "posts_blocks_reference_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_posts_categories_order_idx" ON "posts_blocks_posts_categories" USING btree ("order");
  CREATE INDEX "posts_blocks_posts_categories_parent_idx" ON "posts_blocks_posts_categories" USING btree ("parent_id");
  CREATE INDEX "posts_blocks_posts_order_idx" ON "posts_blocks_posts" USING btree ("_order");
  CREATE INDEX "posts_blocks_posts_parent_id_idx" ON "posts_blocks_posts" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_posts_path_idx" ON "posts_blocks_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_posts_locales_locale_parent_id_unique" ON "posts_blocks_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_posts_locales_parent_id_idx" ON "posts_blocks_posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_job_list_order_idx" ON "posts_blocks_job_list" USING btree ("_order");
  CREATE INDEX "posts_blocks_job_list_parent_id_idx" ON "posts_blocks_job_list" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_job_list_path_idx" ON "posts_blocks_job_list" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_job_list_locales_locale_parent_id_unique" ON "posts_blocks_job_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_job_list_locales_parent_id_idx" ON "posts_blocks_job_list_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_job_teaser_order_idx" ON "posts_blocks_job_teaser" USING btree ("_order");
  CREATE INDEX "posts_blocks_job_teaser_parent_id_idx" ON "posts_blocks_job_teaser" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_job_teaser_path_idx" ON "posts_blocks_job_teaser" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_job_teaser_locales_locale_parent_id_unique" ON "posts_blocks_job_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_job_teaser_locales_parent_id_idx" ON "posts_blocks_job_teaser_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_team_grid_order_idx" ON "posts_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_team_grid_parent_id_idx" ON "posts_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_team_grid_path_idx" ON "posts_blocks_team_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_team_grid_locales_locale_parent_id_unique" ON "posts_blocks_team_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_team_grid_locales_parent_id_idx" ON "posts_blocks_team_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_order_idx" ON "posts_blocks_contact" USING btree ("_order");
  CREATE INDEX "posts_blocks_contact_parent_id_idx" ON "posts_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_path_idx" ON "posts_blocks_contact" USING btree ("_path");
  CREATE INDEX "posts_blocks_contact_person_idx" ON "posts_blocks_contact" USING btree ("person_id");
  CREATE UNIQUE INDEX "posts_blocks_contact_locales_locale_parent_id_unique" ON "posts_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_contact_locales_parent_id_idx" ON "posts_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contacts_items_links_order_idx" ON "posts_blocks_contacts_items_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_contacts_items_links_parent_id_idx" ON "posts_blocks_contacts_items_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_contacts_items_links_locales_locale_parent_id_u" ON "posts_blocks_contacts_items_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_contacts_items_links_locales_parent_id_idx" ON "posts_blocks_contacts_items_links_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contacts_items_order_idx" ON "posts_blocks_contacts_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_contacts_items_parent_id_idx" ON "posts_blocks_contacts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_blocks_contacts_items_locales_locale_parent_id_unique" ON "posts_blocks_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_contacts_items_locales_parent_id_idx" ON "posts_blocks_contacts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contacts_order_idx" ON "posts_blocks_contacts" USING btree ("_order");
  CREATE INDEX "posts_blocks_contacts_parent_id_idx" ON "posts_blocks_contacts" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contacts_path_idx" ON "posts_blocks_contacts" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_contacts_locales_locale_parent_id_unique" ON "posts_blocks_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_contacts_locales_parent_id_idx" ON "posts_blocks_contacts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_form_order_idx" ON "posts_blocks_form" USING btree ("_order");
  CREATE INDEX "posts_blocks_form_parent_id_idx" ON "posts_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_form_path_idx" ON "posts_blocks_form" USING btree ("_path");
  CREATE INDEX "posts_blocks_form_form_idx" ON "posts_blocks_form" USING btree ("form_id");
  CREATE UNIQUE INDEX "posts_blocks_form_locales_locale_parent_id_unique" ON "posts_blocks_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_form_locales_parent_id_idx" ON "posts_blocks_form_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_downloads_order_idx" ON "posts_blocks_downloads" USING btree ("_order");
  CREATE INDEX "posts_blocks_downloads_parent_id_idx" ON "posts_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_downloads_path_idx" ON "posts_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_downloads_locales_locale_parent_id_unique" ON "posts_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_downloads_locales_parent_id_idx" ON "posts_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_order_idx" ON "posts_blocks_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_parent_id_idx" ON "posts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_path_idx" ON "posts_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "posts_blocks_cta_locales_locale_parent_id_unique" ON "posts_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_blocks_cta_locales_parent_id_idx" ON "posts_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_image_idx" ON "posts" USING btree ("image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_slug_idx" ON "posts_locales" USING btree ("slug","_locale");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_branches_id_idx" ON "posts_rels" USING btree ("branches_id");
  CREATE INDEX "posts_rels_files_id_idx" ON "posts_rels" USING btree ("files_id");
  CREATE INDEX "_posts_v_blocks_hero_order_idx" ON "_posts_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_parent_id_idx" ON "_posts_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_path_idx" ON "_posts_v_blocks_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_hero_locales_locale_parent_id_unique" ON "_posts_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_locales_parent_id_idx" ON "_posts_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_order_idx" ON "_posts_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_parent_id_idx" ON "_posts_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_path_idx" ON "_posts_v_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_text_locales_locale_parent_id_unique" ON "_posts_v_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_text_locales_parent_id_idx" ON "_posts_v_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_split_order_idx" ON "_posts_v_blocks_split" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_split_parent_id_idx" ON "_posts_v_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_split_path_idx" ON "_posts_v_blocks_split" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_split_image_idx" ON "_posts_v_blocks_split" USING btree ("image_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_split_locales_locale_parent_id_unique" ON "_posts_v_blocks_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_split_locales_parent_id_idx" ON "_posts_v_blocks_split_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_media_order_idx" ON "_posts_v_blocks_media" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_media_parent_id_idx" ON "_posts_v_blocks_media" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_media_path_idx" ON "_posts_v_blocks_media" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_media_image_idx" ON "_posts_v_blocks_media" USING btree ("image_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_media_locales_locale_parent_id_unique" ON "_posts_v_blocks_media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_media_locales_parent_id_idx" ON "_posts_v_blocks_media_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_items_order_idx" ON "_posts_v_blocks_gallery_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_items_parent_id_idx" ON "_posts_v_blocks_gallery_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_items_image_idx" ON "_posts_v_blocks_gallery_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_gallery_items_locales_locale_parent_id_uniqu" ON "_posts_v_blocks_gallery_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_items_locales_parent_id_idx" ON "_posts_v_blocks_gallery_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_gallery_locales_locale_parent_id_unique" ON "_posts_v_blocks_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_locales_parent_id_idx" ON "_posts_v_blocks_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_video_order_idx" ON "_posts_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_video_parent_id_idx" ON "_posts_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_video_path_idx" ON "_posts_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_video_poster_idx" ON "_posts_v_blocks_video" USING btree ("poster_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_video_locales_locale_parent_id_unique" ON "_posts_v_blocks_video_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_video_locales_parent_id_idx" ON "_posts_v_blocks_video_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_quote_order_idx" ON "_posts_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_quote_parent_id_idx" ON "_posts_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_quote_path_idx" ON "_posts_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_quote_image_idx" ON "_posts_v_blocks_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_quote_locales_locale_parent_id_unique" ON "_posts_v_blocks_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_quote_locales_parent_id_idx" ON "_posts_v_blocks_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_cards_order_idx" ON "_posts_v_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_card_grid_cards_parent_id_idx" ON "_posts_v_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_cards_image_idx" ON "_posts_v_blocks_card_grid_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_card_grid_cards_locales_locale_parent_id_uni" ON "_posts_v_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_cards_locales_parent_id_idx" ON "_posts_v_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_order_idx" ON "_posts_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_card_grid_parent_id_idx" ON "_posts_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_path_idx" ON "_posts_v_blocks_card_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_card_grid_locales_locale_parent_id_unique" ON "_posts_v_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_card_grid_locales_parent_id_idx" ON "_posts_v_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_order_idx" ON "_posts_v_blocks_feature" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_feature_parent_id_idx" ON "_posts_v_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_path_idx" ON "_posts_v_blocks_feature" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_feature_locales_locale_parent_id_unique" ON "_posts_v_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_locales_parent_id_idx" ON "_posts_v_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_numbered_items_order_idx" ON "_posts_v_blocks_numbered_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_numbered_items_parent_id_idx" ON "_posts_v_blocks_numbered_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_numbered_items_locales_locale_parent_id_uniq" ON "_posts_v_blocks_numbered_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_numbered_items_locales_parent_id_idx" ON "_posts_v_blocks_numbered_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_numbered_order_idx" ON "_posts_v_blocks_numbered" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_numbered_parent_id_idx" ON "_posts_v_blocks_numbered" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_numbered_path_idx" ON "_posts_v_blocks_numbered" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_numbered_locales_locale_parent_id_unique" ON "_posts_v_blocks_numbered_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_numbered_locales_parent_id_idx" ON "_posts_v_blocks_numbered_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_items_order_idx" ON "_posts_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stats_items_parent_id_idx" ON "_posts_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_stats_items_locales_locale_parent_id_unique" ON "_posts_v_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_items_locales_parent_id_idx" ON "_posts_v_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_order_idx" ON "_posts_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stats_parent_id_idx" ON "_posts_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_path_idx" ON "_posts_v_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_stats_locales_locale_parent_id_unique" ON "_posts_v_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_stats_locales_parent_id_idx" ON "_posts_v_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_items_order_idx" ON "_posts_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_items_parent_id_idx" ON "_posts_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_faq_items_locales_locale_parent_id_unique" ON "_posts_v_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_items_locales_parent_id_idx" ON "_posts_v_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_order_idx" ON "_posts_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_parent_id_idx" ON "_posts_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_path_idx" ON "_posts_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_faq_locales_locale_parent_id_unique" ON "_posts_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_locales_parent_id_idx" ON "_posts_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_story_steps_order_idx" ON "_posts_v_blocks_story_steps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_story_steps_parent_id_idx" ON "_posts_v_blocks_story_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_story_steps_locales_locale_parent_id_unique" ON "_posts_v_blocks_story_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_story_steps_locales_parent_id_idx" ON "_posts_v_blocks_story_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_story_order_idx" ON "_posts_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_story_parent_id_idx" ON "_posts_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_story_path_idx" ON "_posts_v_blocks_story" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_story_locales_locale_parent_id_unique" ON "_posts_v_blocks_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_story_locales_parent_id_idx" ON "_posts_v_blocks_story_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_items_order_idx" ON "_posts_v_blocks_logos_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_logos_items_parent_id_idx" ON "_posts_v_blocks_logos_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_items_logo_idx" ON "_posts_v_blocks_logos_items" USING btree ("logo_id");
  CREATE INDEX "_posts_v_blocks_logos_order_idx" ON "_posts_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_logos_parent_id_idx" ON "_posts_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_path_idx" ON "_posts_v_blocks_logos" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_logos_locales_locale_parent_id_unique" ON "_posts_v_blocks_logos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_locales_parent_id_idx" ON "_posts_v_blocks_logos_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_reference_order_idx" ON "_posts_v_blocks_reference" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_reference_parent_id_idx" ON "_posts_v_blocks_reference" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_reference_path_idx" ON "_posts_v_blocks_reference" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_reference_logo_idx" ON "_posts_v_blocks_reference" USING btree ("logo_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_reference_locales_locale_parent_id_unique" ON "_posts_v_blocks_reference_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_reference_locales_parent_id_idx" ON "_posts_v_blocks_reference_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_posts_categories_order_idx" ON "_posts_v_blocks_posts_categories" USING btree ("order");
  CREATE INDEX "_posts_v_blocks_posts_categories_parent_idx" ON "_posts_v_blocks_posts_categories" USING btree ("parent_id");
  CREATE INDEX "_posts_v_blocks_posts_order_idx" ON "_posts_v_blocks_posts" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_posts_parent_id_idx" ON "_posts_v_blocks_posts" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_posts_path_idx" ON "_posts_v_blocks_posts" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_posts_locales_locale_parent_id_unique" ON "_posts_v_blocks_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_posts_locales_parent_id_idx" ON "_posts_v_blocks_posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_job_list_order_idx" ON "_posts_v_blocks_job_list" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_job_list_parent_id_idx" ON "_posts_v_blocks_job_list" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_job_list_path_idx" ON "_posts_v_blocks_job_list" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_job_list_locales_locale_parent_id_unique" ON "_posts_v_blocks_job_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_job_list_locales_parent_id_idx" ON "_posts_v_blocks_job_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_job_teaser_order_idx" ON "_posts_v_blocks_job_teaser" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_job_teaser_parent_id_idx" ON "_posts_v_blocks_job_teaser" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_job_teaser_path_idx" ON "_posts_v_blocks_job_teaser" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_job_teaser_locales_locale_parent_id_unique" ON "_posts_v_blocks_job_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_job_teaser_locales_parent_id_idx" ON "_posts_v_blocks_job_teaser_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_team_grid_order_idx" ON "_posts_v_blocks_team_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_team_grid_parent_id_idx" ON "_posts_v_blocks_team_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_team_grid_path_idx" ON "_posts_v_blocks_team_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_team_grid_locales_locale_parent_id_unique" ON "_posts_v_blocks_team_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_team_grid_locales_parent_id_idx" ON "_posts_v_blocks_team_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_order_idx" ON "_posts_v_blocks_contact" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contact_parent_id_idx" ON "_posts_v_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_path_idx" ON "_posts_v_blocks_contact" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_contact_person_idx" ON "_posts_v_blocks_contact" USING btree ("person_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_contact_locales_locale_parent_id_unique" ON "_posts_v_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_locales_parent_id_idx" ON "_posts_v_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_items_links_order_idx" ON "_posts_v_blocks_contacts_items_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contacts_items_links_parent_id_idx" ON "_posts_v_blocks_contacts_items_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_contacts_items_links_locales_locale_parent_i" ON "_posts_v_blocks_contacts_items_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_items_links_locales_parent_id_idx" ON "_posts_v_blocks_contacts_items_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_items_order_idx" ON "_posts_v_blocks_contacts_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contacts_items_parent_id_idx" ON "_posts_v_blocks_contacts_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_contacts_items_locales_locale_parent_id_uniq" ON "_posts_v_blocks_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_items_locales_parent_id_idx" ON "_posts_v_blocks_contacts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_order_idx" ON "_posts_v_blocks_contacts" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contacts_parent_id_idx" ON "_posts_v_blocks_contacts" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_path_idx" ON "_posts_v_blocks_contacts" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_contacts_locales_locale_parent_id_unique" ON "_posts_v_blocks_contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_contacts_locales_parent_id_idx" ON "_posts_v_blocks_contacts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_form_order_idx" ON "_posts_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_form_parent_id_idx" ON "_posts_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_form_path_idx" ON "_posts_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_form_form_idx" ON "_posts_v_blocks_form" USING btree ("form_id");
  CREATE UNIQUE INDEX "_posts_v_blocks_form_locales_locale_parent_id_unique" ON "_posts_v_blocks_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_form_locales_parent_id_idx" ON "_posts_v_blocks_form_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_downloads_order_idx" ON "_posts_v_blocks_downloads" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_downloads_parent_id_idx" ON "_posts_v_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_downloads_path_idx" ON "_posts_v_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_downloads_locales_locale_parent_id_unique" ON "_posts_v_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_downloads_locales_parent_id_idx" ON "_posts_v_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_order_idx" ON "_posts_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_parent_id_idx" ON "_posts_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_path_idx" ON "_posts_v_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "_posts_v_blocks_cta_locales_locale_parent_id_unique" ON "_posts_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_locales_parent_id_idx" ON "_posts_v_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_image_idx" ON "_posts_v" USING btree ("version_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_branches_id_idx" ON "_posts_v_rels" USING btree ("branches_id");
  CREATE INDEX "_posts_v_rels_files_id_idx" ON "_posts_v_rels" USING btree ("files_id");
  CREATE INDEX "files_updated_at_idx" ON "files" USING btree ("updated_at");
  CREATE INDEX "files_created_at_idx" ON "files" USING btree ("created_at");
  CREATE UNIQUE INDEX "files_filename_idx" ON "files" USING btree ("filename");
  CREATE UNIQUE INDEX "files_locales_locale_parent_id_unique" ON "files_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "files_locales_parent_id_idx" ON "files_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_checkbox_locales_locale_parent_id_unique" ON "forms_blocks_checkbox_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_checkbox_locales_parent_id_idx" ON "forms_blocks_checkbox_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_email_locales_locale_parent_id_unique" ON "forms_blocks_email_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_email_locales_parent_id_idx" ON "forms_blocks_email_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_message_locales_locale_parent_id_unique" ON "forms_blocks_message_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_message_locales_parent_id_idx" ON "forms_blocks_message_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_number_locales_locale_parent_id_unique" ON "forms_blocks_number_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_number_locales_parent_id_idx" ON "forms_blocks_number_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_blocks_select_options_locales_locale_parent_id_unique" ON "forms_blocks_select_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_select_options_locales_parent_id_idx" ON "forms_blocks_select_options_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_select_locales_locale_parent_id_unique" ON "forms_blocks_select_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_select_locales_parent_id_idx" ON "forms_blocks_select_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_text_locales_locale_parent_id_unique" ON "forms_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_text_locales_parent_id_idx" ON "forms_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_textarea_locales_locale_parent_id_unique" ON "forms_blocks_textarea_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_textarea_locales_parent_id_idx" ON "forms_blocks_textarea_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_emails_locales_locale_parent_id_unique" ON "forms_emails_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_emails_locales_parent_id_idx" ON "forms_emails_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE UNIQUE INDEX "forms_locales_locale_parent_id_unique" ON "forms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_locales_parent_id_idx" ON "forms_locales" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_files_fk" FOREIGN KEY ("files_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_files_fk" FOREIGN KEY ("files_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_files_fk" FOREIGN KEY ("files_id") REFERENCES "public"."files"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_files_id_idx" ON "pages_rels" USING btree ("files_id");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_files_id_idx" ON "_pages_v_rels" USING btree ("files_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_files_id_idx" ON "payload_locked_documents_rels" USING btree ("files_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_posts_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_downloads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_downloads_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_posts_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_downloads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_downloads_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_feature_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_numbered_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_numbered_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_numbered" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_numbered_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_stats_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_story_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_story_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_story_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_logos_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_reference" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_reference_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_posts_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_job_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_job_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_job_teaser" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_job_teaser_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_team_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_team_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts_items_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contacts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_downloads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_downloads_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_video_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_quote_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_feature_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_numbered_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_numbered_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_numbered" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_numbered_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_stats_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_story_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_story_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_story_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_logos_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_logos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_reference" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_reference_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_posts_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_job_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_job_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_job_teaser" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_job_teaser_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_team_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_team_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts_items_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts_items_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contacts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_form_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_downloads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_downloads_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "files" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "files_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_checkbox" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_checkbox_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_email" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_email_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_message" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_message_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_number" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_number_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_select_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_select_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_select" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_select_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_textarea" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_blocks_textarea_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_emails" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_emails_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forms_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_submissions_submission_data" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "form_submissions" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_split" CASCADE;
  DROP TABLE "pages_blocks_split_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery_items" CASCADE;
  DROP TABLE "pages_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_gallery_locales" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_video_locales" CASCADE;
  DROP TABLE "pages_blocks_quote" CASCADE;
  DROP TABLE "pages_blocks_quote_locales" CASCADE;
  DROP TABLE "pages_blocks_posts_categories" CASCADE;
  DROP TABLE "pages_blocks_posts" CASCADE;
  DROP TABLE "pages_blocks_posts_locales" CASCADE;
  DROP TABLE "pages_blocks_form" CASCADE;
  DROP TABLE "pages_blocks_form_locales" CASCADE;
  DROP TABLE "pages_blocks_downloads" CASCADE;
  DROP TABLE "pages_blocks_downloads_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_split" CASCADE;
  DROP TABLE "_pages_v_blocks_split_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_items" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_video_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_posts_categories" CASCADE;
  DROP TABLE "_pages_v_blocks_posts" CASCADE;
  DROP TABLE "_pages_v_blocks_posts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_form" CASCADE;
  DROP TABLE "_pages_v_blocks_form_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads_locales" CASCADE;
  DROP TABLE "posts_blocks_hero" CASCADE;
  DROP TABLE "posts_blocks_hero_locales" CASCADE;
  DROP TABLE "posts_blocks_text" CASCADE;
  DROP TABLE "posts_blocks_text_locales" CASCADE;
  DROP TABLE "posts_blocks_split" CASCADE;
  DROP TABLE "posts_blocks_split_locales" CASCADE;
  DROP TABLE "posts_blocks_media" CASCADE;
  DROP TABLE "posts_blocks_media_locales" CASCADE;
  DROP TABLE "posts_blocks_gallery_items" CASCADE;
  DROP TABLE "posts_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_gallery_locales" CASCADE;
  DROP TABLE "posts_blocks_video" CASCADE;
  DROP TABLE "posts_blocks_video_locales" CASCADE;
  DROP TABLE "posts_blocks_quote" CASCADE;
  DROP TABLE "posts_blocks_quote_locales" CASCADE;
  DROP TABLE "posts_blocks_card_grid_cards" CASCADE;
  DROP TABLE "posts_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "posts_blocks_card_grid" CASCADE;
  DROP TABLE "posts_blocks_card_grid_locales" CASCADE;
  DROP TABLE "posts_blocks_feature" CASCADE;
  DROP TABLE "posts_blocks_feature_locales" CASCADE;
  DROP TABLE "posts_blocks_numbered_items" CASCADE;
  DROP TABLE "posts_blocks_numbered_items_locales" CASCADE;
  DROP TABLE "posts_blocks_numbered" CASCADE;
  DROP TABLE "posts_blocks_numbered_locales" CASCADE;
  DROP TABLE "posts_blocks_stats_items" CASCADE;
  DROP TABLE "posts_blocks_stats_items_locales" CASCADE;
  DROP TABLE "posts_blocks_stats" CASCADE;
  DROP TABLE "posts_blocks_stats_locales" CASCADE;
  DROP TABLE "posts_blocks_faq_items" CASCADE;
  DROP TABLE "posts_blocks_faq_items_locales" CASCADE;
  DROP TABLE "posts_blocks_faq" CASCADE;
  DROP TABLE "posts_blocks_faq_locales" CASCADE;
  DROP TABLE "posts_blocks_story_steps" CASCADE;
  DROP TABLE "posts_blocks_story_steps_locales" CASCADE;
  DROP TABLE "posts_blocks_story" CASCADE;
  DROP TABLE "posts_blocks_story_locales" CASCADE;
  DROP TABLE "posts_blocks_logos_items" CASCADE;
  DROP TABLE "posts_blocks_logos" CASCADE;
  DROP TABLE "posts_blocks_logos_locales" CASCADE;
  DROP TABLE "posts_blocks_reference" CASCADE;
  DROP TABLE "posts_blocks_reference_locales" CASCADE;
  DROP TABLE "posts_blocks_posts_categories" CASCADE;
  DROP TABLE "posts_blocks_posts" CASCADE;
  DROP TABLE "posts_blocks_posts_locales" CASCADE;
  DROP TABLE "posts_blocks_job_list" CASCADE;
  DROP TABLE "posts_blocks_job_list_locales" CASCADE;
  DROP TABLE "posts_blocks_job_teaser" CASCADE;
  DROP TABLE "posts_blocks_job_teaser_locales" CASCADE;
  DROP TABLE "posts_blocks_team_grid" CASCADE;
  DROP TABLE "posts_blocks_team_grid_locales" CASCADE;
  DROP TABLE "posts_blocks_contact" CASCADE;
  DROP TABLE "posts_blocks_contact_locales" CASCADE;
  DROP TABLE "posts_blocks_contacts_items_links" CASCADE;
  DROP TABLE "posts_blocks_contacts_items_links_locales" CASCADE;
  DROP TABLE "posts_blocks_contacts_items" CASCADE;
  DROP TABLE "posts_blocks_contacts_items_locales" CASCADE;
  DROP TABLE "posts_blocks_contacts" CASCADE;
  DROP TABLE "posts_blocks_contacts_locales" CASCADE;
  DROP TABLE "posts_blocks_form" CASCADE;
  DROP TABLE "posts_blocks_form_locales" CASCADE;
  DROP TABLE "posts_blocks_downloads" CASCADE;
  DROP TABLE "posts_blocks_downloads_locales" CASCADE;
  DROP TABLE "posts_blocks_cta" CASCADE;
  DROP TABLE "posts_blocks_cta_locales" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_blocks_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_text" CASCADE;
  DROP TABLE "_posts_v_blocks_text_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_split" CASCADE;
  DROP TABLE "_posts_v_blocks_split_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_media" CASCADE;
  DROP TABLE "_posts_v_blocks_media_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_items" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_items_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_video" CASCADE;
  DROP TABLE "_posts_v_blocks_video_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_quote" CASCADE;
  DROP TABLE "_posts_v_blocks_quote_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_card_grid_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_card_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_card_grid_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_feature" CASCADE;
  DROP TABLE "_posts_v_blocks_feature_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_numbered_items" CASCADE;
  DROP TABLE "_posts_v_blocks_numbered_items_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_numbered" CASCADE;
  DROP TABLE "_posts_v_blocks_numbered_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_stats_items" CASCADE;
  DROP TABLE "_posts_v_blocks_stats_items_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_stats" CASCADE;
  DROP TABLE "_posts_v_blocks_stats_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_items" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_faq" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_story_steps" CASCADE;
  DROP TABLE "_posts_v_blocks_story_steps_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_story" CASCADE;
  DROP TABLE "_posts_v_blocks_story_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_logos_items" CASCADE;
  DROP TABLE "_posts_v_blocks_logos" CASCADE;
  DROP TABLE "_posts_v_blocks_logos_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_reference" CASCADE;
  DROP TABLE "_posts_v_blocks_reference_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_posts_categories" CASCADE;
  DROP TABLE "_posts_v_blocks_posts" CASCADE;
  DROP TABLE "_posts_v_blocks_posts_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_job_list" CASCADE;
  DROP TABLE "_posts_v_blocks_job_list_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_job_teaser" CASCADE;
  DROP TABLE "_posts_v_blocks_job_teaser_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_team_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_team_grid_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_contact" CASCADE;
  DROP TABLE "_posts_v_blocks_contact_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts_items_links" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts_items_links_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts_items" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts_items_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts" CASCADE;
  DROP TABLE "_posts_v_blocks_contacts_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_form" CASCADE;
  DROP TABLE "_posts_v_blocks_form_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_downloads" CASCADE;
  DROP TABLE "_posts_v_blocks_downloads_locales" CASCADE;
  DROP TABLE "_posts_v_blocks_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "files" CASCADE;
  DROP TABLE "files_locales" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_checkbox_locales" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_email_locales" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_message_locales" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_number_locales" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select_options_locales" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_select_locales" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_text_locales" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_blocks_textarea_locales" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms_emails_locales" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_locales" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT "pages_parent_id_pages_id_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_posts_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_files_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_parent_id_pages_id_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_posts_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_files_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_posts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_files_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_forms_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_form_submissions_fk";
  
  DROP INDEX "pages_parent_idx";
  DROP INDEX "pages_rels_posts_id_idx";
  DROP INDEX "pages_rels_files_id_idx";
  DROP INDEX "_pages_v_version_version_parent_idx";
  DROP INDEX "_pages_v_rels_posts_id_idx";
  DROP INDEX "_pages_v_rels_files_id_idx";
  DROP INDEX "payload_locked_documents_rels_posts_id_idx";
  DROP INDEX "payload_locked_documents_rels_files_id_idx";
  DROP INDEX "payload_locked_documents_rels_forms_id_idx";
  DROP INDEX "payload_locked_documents_rels_form_submissions_id_idx";
  ALTER TABLE "pages" DROP COLUMN "template";
  ALTER TABLE "pages" DROP COLUMN "parent_id";
  ALTER TABLE "pages" DROP COLUMN "show_in_footer";
  ALTER TABLE "pages_rels" DROP COLUMN "posts_id";
  ALTER TABLE "pages_rels" DROP COLUMN "files_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_template";
  ALTER TABLE "_pages_v" DROP COLUMN "version_parent_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_show_in_footer";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "posts_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "files_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "posts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "files_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "forms_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "form_submissions_id";
  DROP TYPE "public"."enum_pages_blocks_split_image_side";
  DROP TYPE "public"."enum_pages_blocks_gallery_display";
  DROP TYPE "public"."enum_pages_blocks_posts_categories";
  DROP TYPE "public"."enum_pages_template";
  DROP TYPE "public"."enum__pages_v_blocks_split_image_side";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_display";
  DROP TYPE "public"."enum__pages_v_blocks_posts_categories";
  DROP TYPE "public"."enum__pages_v_version_template";
  DROP TYPE "public"."enum_posts_blocks_hero_variant";
  DROP TYPE "public"."enum_posts_blocks_split_image_side";
  DROP TYPE "public"."enum_posts_blocks_gallery_display";
  DROP TYPE "public"."enum_posts_blocks_card_grid_cards_art";
  DROP TYPE "public"."enum_posts_blocks_feature_art";
  DROP TYPE "public"."enum_posts_blocks_feature_tone";
  DROP TYPE "public"."enum_posts_blocks_numbered_items_art";
  DROP TYPE "public"."enum_posts_blocks_posts_categories";
  DROP TYPE "public"."enum_posts_category";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_blocks_hero_variant";
  DROP TYPE "public"."enum__posts_v_blocks_split_image_side";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_display";
  DROP TYPE "public"."enum__posts_v_blocks_card_grid_cards_art";
  DROP TYPE "public"."enum__posts_v_blocks_feature_art";
  DROP TYPE "public"."enum__posts_v_blocks_feature_tone";
  DROP TYPE "public"."enum__posts_v_blocks_numbered_items_art";
  DROP TYPE "public"."enum__posts_v_blocks_posts_categories";
  DROP TYPE "public"."enum__posts_v_version_category";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_forms_confirmation_type";`)
}

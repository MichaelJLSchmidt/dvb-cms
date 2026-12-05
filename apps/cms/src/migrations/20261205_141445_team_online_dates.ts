import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "team_members" ADD COLUMN "online_from" timestamp(3) with time zone;
  ALTER TABLE "team_members" ADD COLUMN "online_until" timestamp(3) with time zone;
  UPDATE "team_members" SET "online_from" = "created_at";
  UPDATE "team_members" SET "online_until" = now() WHERE "visible" = false;
  ALTER TABLE "team_members" ALTER COLUMN "online_from" SET NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "team_members" DROP COLUMN "online_from";
  ALTER TABLE "team_members" DROP COLUMN "online_until";`)
}

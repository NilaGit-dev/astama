import { drizzle } from "drizzle-orm/libsql";
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const db = drizzle({
  connection: {
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  },
});

export const profileTable = sqliteTable("profile", {
  id: int().primaryKey({ autoIncrement: true }),
  about: text().notNull(),
  name: text().notNull(),
  address: text().notNull(),
  founded_at: text().notNull(),
  deed_number: text().notNull(),
  notary_name: text().notNull(),
  ahu_number: text().notNull(),
  npwp: text().notNull(),
  pkp_number: text().notNull(),
  director_name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  operational_day_start: text().notNull(),
  operational_day_end: text().notNull(),
  operational_hour_start: text().notNull(),
  operational_hour_end: text().notNull(),
  map_url: text().notNull(),
  map_iframe_url: text().notNull(),
  organization_chart_image_url: text().notNull(),
});

export const visionTable = sqliteTable("vision", {
  id: int().primaryKey({ autoIncrement: true }),
  content: text().notNull(),
});

export const missionTable = sqliteTable("mission", {
  id: int().primaryKey({ autoIncrement: true }),
  content: text().notNull(),
});

export const valuesTable = sqliteTable("values", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
});

export const messagesTable = sqliteTable("messages", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  company: text().notNull(),
  role: text(),
  body: text().notNull(),
});

export const servicesTable = sqliteTable("services", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
  image_url: text().notNull(),
  image_id: text(),
});

export const usersTable = sqliteTable("users", {
  id: int().primaryKey({ autoIncrement: true }),
  username: text().notNull(),
  password: text().notNull(),
});

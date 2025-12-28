import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const properties = pgTable("properties", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    address: text("address").notNull(),
    price: integer("price").notNull(),
    type: text("type").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

export type Property = typeof properties.$inferSelect;
export type NewProperty = typeof properties.$inferInsert;

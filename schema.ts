import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const moodboards = pgTable("moodboards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vibeInput: text("vibe_input").notNull(),
  keywords: jsonb("keywords").$type<string[]>().notNull(),
  colorPalette: jsonb("color_palette").$type<{
    hex: string;
    name: string;
  }[]>().notNull(),
  images: jsonb("images").$type<{
    url: string;
    description: string;
  }[]>().notNull(),
  typography: jsonb("typography").$type<{
    primary: { name: string; category: string; description: string };
    secondary: { name: string; category: string; description: string };
  }>().notNull(),
  shareUrl: text("share_url"),
});

export const insertMoodboardSchema = createInsertSchema(moodboards).omit({
  id: true,
  shareUrl: true,
});

export type InsertMoodboard = z.infer<typeof insertMoodboardSchema>;
export type Moodboard = typeof moodboards.$inferSelect;

// Response types for API
export const generateMoodboardResponseSchema = z.object({
  moodboard: z.object({
    id: z.string(),
    vibeInput: z.string(),
    keywords: z.array(z.string()),
    colorPalette: z.array(z.object({
      hex: z.string(),
      name: z.string(),
    })),
    images: z.array(z.object({
      url: z.string(),
      description: z.string(),
    })),
    typography: z.object({
      primary: z.object({
        name: z.string(),
        category: z.string(),
        description: z.string(),
      }),
      secondary: z.object({
        name: z.string(),
        category: z.string(),
        description: z.string(),
      }),
    }),
    shareUrl: z.string().optional(),
  }),
});

export type GenerateMoodboardResponse = z.infer<typeof generateMoodboardResponseSchema>;

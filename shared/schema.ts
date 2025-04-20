import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Define schema for food image analysis
export const foodAnalyses = pgTable("food_analyses", {
  id: serial("id").primaryKey(),
  imageHash: text("image_hash").notNull(),
  primaryItem: text("primary_item").notNull(),
  toppings: text("toppings").array(),
  garnishes: text("garnishes").array(),
  createdAt: text("created_at").notNull(),
});

export const insertFoodAnalysisSchema = createInsertSchema(foodAnalyses).omit({
  id: true,
});

export type InsertFoodAnalysis = z.infer<typeof insertFoodAnalysisSchema>;
export type FoodAnalysis = typeof foodAnalyses.$inferSelect;

// Schema for analyzing food image
export const analyzeImageSchema = z.object({
  image: z.string().min(1, "Image data is required")
});

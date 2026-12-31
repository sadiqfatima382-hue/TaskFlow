
import { z } from "zod";

// Create Category Validation
export const createCategorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required"),
  color: z.string().trim().optional(),
});

// Update Category Validation
export const updateCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name cannot be empty")
    .optional(),

  color: z.string().trim().nullable().optional(),
});

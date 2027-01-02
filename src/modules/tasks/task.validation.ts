
import { z } from "zod";

// 1. Create Task Validation
export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Task title is required"),

  description: z.string().trim().optional(),

  priority: z
    .enum(["LOW", "MEDIUM", "HIGH", "URGENT"])
    .optional(),

  dueDate: z.coerce.date().optional(),

  categoryId: z.string().uuid().optional(),

  assignedToId: z.string().uuid().optional(),
});

// 2. Update Task Validation
export const updateTaskSchema = z.object({
  title: z.string().trim().min(1, "Task title cannot be empty").optional(),

  description: z.string().trim().nullable().optional(),

  status: z
    .enum(["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"])
    .optional(),

  priority: z
    .enum(["LOW", "MEDIUM", "HIGH", "URGENT"])
    .optional(),

  dueDate: z.coerce.date().nullable().optional(),

  categoryId: z.string().uuid().nullable().optional(),

  assignedToId: z.string().uuid().nullable().optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field is required for updating a task",
  }
);

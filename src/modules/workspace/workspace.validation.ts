import { z } from "zod";

export const createWorkspaceSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Workspace name must be at least 2 characters")
    .max(50, "Workspace name cannot exceed 50 characters"),

  type: z.enum(["PERSONAL", "TEAM"]),
});

export const updateWorkspaceSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Workspace name must be at least 2 characters")
    .max(50, "Workspace name cannot exceed 50 characters"),
});
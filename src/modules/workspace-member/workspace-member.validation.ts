import { z } from "zod";

// Add workspace member
export const addWorkspaceMemberSchema = z.object({
  email: z.string().trim().email("Please provide a valid email"),
  role: z.enum(["ADMIN", "MEMBER"]),
});

// Update member role
export const updateWorkspaceMemberRoleSchema = z.object({
  role: z.enum(["ADMIN", "MEMBER"]),
});
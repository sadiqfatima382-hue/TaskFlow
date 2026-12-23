import { Router } from "express";
import * as workspaceMemberController from "./workspace-member.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {addWorkspaceMemberSchema, updateWorkspaceMemberRoleSchema} from "./workspace-member.validation.js";

const router = Router();

// Add a member
router.post(
    "/:workspaceId/members",
    authenticate,
    validate(addWorkspaceMemberSchema),
    workspaceMemberController.addWorkspaceMember
);

// Get all workspace members
router.get(
    "/:workspaceId/members",
    authenticate,
    workspaceMemberController.getWorkspaceMembers
);

// Update member role
router.patch(
    "/:workspaceId/members/:userId",
    authenticate,
    validate(updateWorkspaceMemberRoleSchema),
    workspaceMemberController.updateWorkspaceMemberRole
);

// Remove a member
router.delete(
    "/:workspaceId/members/:userId",
    authenticate,
    workspaceMemberController.removeWorkspaceMember
);

export default router;
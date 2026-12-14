import { Router } from "express";
import {  createWorkspace,  getWorkspace,  updateWorkspace,  deleteWorkspace,} from "./workspace.controller.js"
import {  createWorkspaceSchema,  updateWorkspaceSchema,} from "./workspace.validation.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/", authenticate, validate(createWorkspaceSchema), createWorkspace);

router.get("/:workspaceId", authenticate, getWorkspace);

router.patch("/:workspaceId", authenticate, validate(updateWorkspaceSchema), updateWorkspace);

router.delete("/:workspaceId", authenticate, deleteWorkspace);

export default router;
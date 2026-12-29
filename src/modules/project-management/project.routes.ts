import { Router } from "express";
import * as projectController from "./project.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createProjectSchema, updateProjectSchema, } from "./project.validation.js";

const router = Router();

// Create project
router.post("/:workspaceId", authenticate, validate(createProjectSchema), projectController.createProject);

// Get all projects in a workspace
router.get("/:workspaceId", authenticate, projectController.getProjectsByWorkspace);

// Get single project
router.get("/project/:projectId", authenticate, projectController.getProjectById);

// Update project
router.patch("/:projectId", authenticate, validate(updateProjectSchema), projectController.updateProject);

// Delete project
router.delete("/:projectId", authenticate, projectController.deleteProject);

export default router;
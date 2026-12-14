import { Router } from "express";
import {  createWorkspace,  getWorkspace,  updateWorkspace,  deleteWorkspace,} from "./workspace.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", authenticate, createWorkspace);

router.get("/:workspaceId", authenticate, getWorkspace);

router.patch("/:workspaceId", authenticate, updateWorkspace);

router.delete("/:workspaceId", authenticate, deleteWorkspace);

export default router;
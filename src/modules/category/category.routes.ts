
import { Router } from "express";
import * as categoryController from "./category.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {createCategorySchema,updateCategorySchema,} from "./category.validation..js";

const router = Router();

// Create Category
router.post(
  "/:workspaceId",
  authenticate,
  validate(createCategorySchema),
  categoryController.createCategory
);

// Get All Categories in a Workspace
router.get(
  "/workspace/:workspaceId",
  authenticate,
  categoryController.getCategoriesByWorkspace
);

// Get Single Category
router.get(
  "/:categoryId",
  authenticate,
  categoryController.getCategoryById
);

// Update Category
router.patch(
  "/:categoryId",
  authenticate,
  validate(updateCategorySchema),
  categoryController.updateCategory
);

// Delete Category
router.delete(
  "/:categoryId",
  authenticate,
  categoryController.deleteCategory
);

export default router;

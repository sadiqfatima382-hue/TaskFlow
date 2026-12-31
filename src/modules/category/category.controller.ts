
import type { Request, Response, NextFunction } from "express";
import * as categoryService from "./category.service.js";

// Create Category
export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, color } = req.body;
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string") {
      throw new Error("Invalid workspace ID");
    }

    const category = await categoryService.createCategoryService(
      name,
      color,
      workspaceId,
      req.user!.id
    );

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Categories in a Workspace
export const getCategoriesByWorkspace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string") {
      throw new Error("Invalid workspace ID");
    }

    const categories =
      await categoryService.getCategoriesByWorkspaceService(
        workspaceId,
        req.user!.id
      );

    res.status(200).json({
      success: true,
      message: "Categories retrieved successfully",
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Category
export const getCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;

    if (typeof categoryId !== "string") {
      throw new Error("Invalid category ID");
    }

    const category = await categoryService.getCategoryByIdService(
      categoryId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Category retrieved successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// Update Category
export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;
    const { name, color } = req.body;

    if (typeof categoryId !== "string") {
      throw new Error("Invalid category ID");
    }

    const category = await categoryService.updateCategoryService(
      categoryId,
      req.user!.id,
      { name, color }
    );

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Category
export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;

    if (typeof categoryId !== "string") {
      throw new Error("Invalid category ID");
    }

    await categoryService.deleteCategoryService(
      categoryId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

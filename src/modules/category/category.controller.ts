import type { Request, Response, NextFunction } from "express";
import * as categoryService from "./category.service.js";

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
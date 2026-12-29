import type { Request, Response, NextFunction } from "express";
import * as projectService from "./project.service.js";

export const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, description } = req.body;
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string") {
      throw new Error("Invalid workspace ID");
    }

    const project = await projectService.createProjectService(
      name,
      description,
      workspaceId,
      req.user!.id
    );

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};
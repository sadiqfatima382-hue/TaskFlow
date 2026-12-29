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

export const getProjectsByWorkspace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string") {
      throw new Error("Invalid workspace ID");
    }

    const projects =
      await projectService.getProjectsByWorkspaceService(
        workspaceId,
        req.user!.id
      );

    res.status(200).json({
      success: true,
      message: "Projects retrieved successfully",
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId } = req.params;

    if (typeof projectId !== "string") {
      throw new Error("Invalid project ID");
    }

    const project = await projectService.getProjectByIdService(
      projectId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Project retrieved successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId } = req.params;
    const { name, description, status } = req.body;

    if (typeof projectId !== "string") {
      throw new Error("Invalid project ID");
    }

    const project = await projectService.updateProjectService(
      projectId,
      req.user!.id,
      { name, description, status }
    );

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId } = req.params;

    if (typeof projectId !== "string") {
      throw new Error("Invalid project ID");
    }

    await projectService.deleteProjectService(
      projectId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
import type { Request, Response, NextFunction } from "express";
import * as workspaceService from "./workspace.service.js";

export const createWorkspace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, type } = req.body;

    const userId = req.user!.id;

    const workspace = await workspaceService.createWorkspaceService(
      name,
      type,
      userId
    );

    res.status(201).json({
      success: true,
      message: "Workspace created successfully",
      data: workspace,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating workspace",
      data: null,
    });
  }
};
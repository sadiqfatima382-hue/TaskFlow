import type { Request, Response, NextFunction } from "express";
import * as workspaceMemberService from "./workspace-member.service.js";
import AppError from "../utils/app.error.js";

export const addWorkspaceMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workspaceId = req.params.workspaceId;

    if (typeof workspaceId !== "string") {
      throw new AppError("Invalid workspace ID", 400);
    }

    const { email, role } = req.body;
    const requesterId = req.user!.id;

    const member =
      await workspaceMemberService.addWorkspaceMemberService(
        workspaceId,
        email,
        role,
        requesterId
      );

    res.status(201).json({
      success: true,
      message: "Workspace member added successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add workspace member",
    });
  }
};
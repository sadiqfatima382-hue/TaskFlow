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

export const getWorkspaceMembers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workspaceId = req.params.workspaceId;

    if (typeof workspaceId !== "string") {
      throw new AppError("Invalid workspace ID", 400);
    }

    const requesterId = req.user!.id;

    const members =
      await workspaceMemberService.getWorkspaceMembersService(
        workspaceId,
        requesterId
      );

    res.status(200).json({
      success: true,
      message: "Workspace members fetched successfully",
      data: members,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch workspace members",
    });
  }
};

export const updateWorkspaceMemberRole = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workspaceId = req.params.workspaceId;
    const targetUserId = req.params.userId;

    if (
      typeof workspaceId !== "string" ||
      typeof targetUserId !== "string"
    ) {
      throw new AppError("Invalid workspace or user ID", 400);
    }

    const { role } = req.body;
    const requesterId = req.user!.id;

    const member =
      await workspaceMemberService.updateWorkspaceMemberRoleService(
        workspaceId,
        targetUserId,
        role,
        requesterId
      );

    res.status(200).json({
      success: true,
      message: "Workspace member role updated successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update workspace member role",
    });
  }
};

export const removeWorkspaceMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const workspaceId = req.params.workspaceId;
    const targetUserId = req.params.userId;

    if (
      typeof workspaceId !== "string" ||
      typeof targetUserId !== "string"
    ) {
      throw new AppError("Invalid workspace or user ID", 400);
    }

    const requesterId = req.user!.id;

    await workspaceMemberService.removeWorkspaceMemberService(
      workspaceId,
      targetUserId,
      requesterId
    );

    res.status(200).json({
      success: true,
      message: "Workspace member removed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to remove workspace member",
    });
  }
};
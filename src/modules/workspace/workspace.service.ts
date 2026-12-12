import * as workspaceRepository from "./workspace.repository.js";
import AppError from "../utils/app.error.js";

type WorkspaceType = "PERSONAL" | "TEAM";

export const createWorkspaceService = async (
  name: string,
  type: WorkspaceType,
  userId: string
) => {
  // 1. Check workspace name
  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new AppError("Workspace name is required", 400);
  }

  // 2. Create workspace
  const workspace = await workspaceRepository.createWorkspace(
    trimmedName,
    type,
    userId
  );

  return workspace;
};

export const getWorkspaceService = async (
  workspaceId: string,
  userId: string
) => {
  // 1. Check whether the workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check whether the user is a member
  const membership = await workspaceRepository.findWorkspaceMembership(
    workspaceId,
    userId
  );

  if (!membership) {
    throw new AppError("You are not a member of this workspace", 403);
  }

  return workspace;
};
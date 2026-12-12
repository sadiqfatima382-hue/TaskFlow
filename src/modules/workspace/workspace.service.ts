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
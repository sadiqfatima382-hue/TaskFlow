import * as projectRepository from "./project.repository.js";
import * as workspaceRepository from "../workspace/workspace.repository.js";
import AppError from "../utils/app.error.js";

export const createProjectService = async (
  name: string,
  description: string | undefined,
  workspaceId: string,
  requesterId: string
) => {
  // 1. Check whether workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check whether requester belongs to workspace
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Check permission
  if (!["OWNER", "ADMIN"].includes(membership.role)) {
    throw new AppError(
      "Only OWNER or ADMIN can create projects",
      403
    );
  }

  // 4. Validate project name
  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new AppError("Project name is required", 400);
  }

  // 5. Create project
  return projectRepository.createProject(
    trimmedName,
    description?.trim() || undefined,
    workspaceId,
    requesterId
  );
};

export const getProjectsByWorkspaceService = async (
  workspaceId: string,
  requesterId: string
) => {
  // 1. Check whether workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check whether requester belongs to workspace
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Get workspace projects
  return projectRepository.findProjectsByWorkspaceId(workspaceId);
};

export const getProjectByIdService = async (
  projectId: string,
  requesterId: string
) => {
  // 1. Find project
  const project = await projectRepository.findProjectById(projectId);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Return project
  return project;
};

export const updateProjectService = async (
  projectId: string,
  requesterId: string,
  data: {
    name?: string;
    description?: string | null;
    status?: "PLANNED" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
  }
) => {
  // 1. Find project
  const project = await projectRepository.findProjectById(projectId);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Check permission
  if (!["OWNER", "ADMIN"].includes(membership.role)) {
    throw new AppError(
      "Only OWNER or ADMIN can update projects",
      403
    );
  }

  // 4. Validate name if provided
  if (data.name !== undefined) {
    data.name = data.name.trim();

    if (!data.name) {
      throw new AppError("Project name cannot be empty", 400);
    }
  }

  // 5. Update project
  return projectRepository.updateProject(projectId, data);
};

export const deleteProjectService = async (
  projectId: string,
  requesterId: string
) => {
  // 1. Find project
  const project = await projectRepository.findProjectById(projectId);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Check permission
  if (!["OWNER", "ADMIN"].includes(membership.role)) {
    throw new AppError(
      "Only OWNER or ADMIN can delete projects",
      403
    );
  }

  // 4. Delete project
  return projectRepository.deleteProject(projectId);
};
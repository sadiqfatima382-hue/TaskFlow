import * as categoryRepository from "./category.repository.js";
import * as workspaceRepository from "../workspace/workspace.repository.js";
import AppError from "../utils/app.error.js";

export const createCategory = async (name: string, color: string|undefined, workspaceId: string, requesterId: string) => {
    const workspace = await workspaceRepository.findWorkspaceById(workspaceId);
    if (!workspace) {
        throw new AppError("Workspace not found", 404);
    }

     const membership = await workspaceRepository.findWorkspaceMembership(workspaceId, requesterId);
    if (!membership){
        throw new AppError("User is not a member of this workspace", 403);
    }

     if (!["OWNER", "ADMIN"].includes(membership.role)) {
    throw new AppError(
      "Only OWNER or ADMIN can create categories",
      403
    );

     const trimmedName = name.trim();

  if (!trimmedName) {
    throw new AppError("Category name is required", 400);
  }

  return categoryRepository.createCategory(
    trimmedName,
    color?.trim() || undefined,
    workspaceId
  );
};
}

export const getCategoriesByWorkspaceService = async (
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

  // 2. Check workspace membership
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

  return categoryRepository.findCategoriesByWorkspaceId(workspaceId);
};

export const getCategoryByIdService = async (
  categoryId: string,
  requesterId: string
) => {
  // 1. Find category
  const category = await categoryRepository.findCategoryById(
    categoryId
  );

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      category.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Return category
  return category;
};
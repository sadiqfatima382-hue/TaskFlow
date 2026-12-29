import * as workspaceMemberRepository from "./workspace-member.repository.js";
import * as workspaceRepository from "../workspace/workspace.repository.js";
import AppError from "../utils/app.error.js";

export const addWorkspaceMemberService = async (
  workspaceId: string,
  email: string,
  role: "ADMIN" | "MEMBER",
  requesterId: string
) => {
  // 1. Check whether workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check requester's membership
  const requesterMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!requesterMembership) {
    throw new AppError("You are not a member of this workspace", 403);
  }

  // 3. Only OWNER and ADMIN can add members
  if (
    requesterMembership.role !== "OWNER" &&
    requesterMembership.role !== "ADMIN"
  ) {
    throw new AppError("You cannot add members to this workspace", 403);
  }

  // Only OWNER can assign ADMIN role
  if (
    requesterMembership.role === "ADMIN" &&
    role === "ADMIN"
  ) {
    throw new AppError(
      "Only the workspace owner can assign the ADMIN role",
      403
    );
  }

  // 4. Find user by email
  const user = await workspaceMemberRepository.findUserByEmail(
    email.toLowerCase().trim()
  );

  if (!user) {
    throw new AppError("User not found", 404);
  }

  // 5. Prevent duplicate membership
  const existingMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      user.id
    );

  if (existingMembership) {
    throw new AppError("User is already a workspace member", 409);
  }

  // 6. Add member
  return workspaceMemberRepository.addWorkspaceMember(
    workspaceId,
    user.id,
    role
  );
};

export const getWorkspaceMembersService = async (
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

  // 2. Check whether requester belongs to this workspace
  const requesterMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!requesterMembership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Get all workspace members
  return workspaceMemberRepository.findWorkspaceMembers(workspaceId);
};

export const updateWorkspaceMemberRoleService = async (
  workspaceId: string,
  targetUserId: string,
  newRole: "ADMIN" | "MEMBER",
  requesterId: string
) => {
  // 1. Check whether workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check requester's membership
  const requesterMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!requesterMembership) {
    throw new AppError("You are not a member of this workspace", 403);
  }

  // 3. Only OWNER and ADMIN can update roles
  if (
    requesterMembership.role !== "OWNER" &&
    requesterMembership.role !== "ADMIN"
  ) {
    throw new AppError("You cannot update member roles", 403);
  }

  // 4. Prevent changing your own role
  if (requesterId === targetUserId) {
    throw new AppError("You cannot change your own role", 403);
  }

  // 5. Check target member
  const targetMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      targetUserId
    );

  if (!targetMembership) {
    throw new AppError("Workspace member not found", 404);
  }

  // 6. OWNER role cannot be changed
  if (targetMembership.role === "OWNER") {
    throw new AppError("Cannot change the owner's role", 403);
  }

  // 7. ADMIN can only manage MEMBER roles
  if (requesterMembership.role === "ADMIN") {
    if (
      targetMembership.role !== "MEMBER" ||
      newRole !== "MEMBER"
    ) {
      throw new AppError(
        "Admins can only update regular members",
        403
      );
    }
  }

  // 8. Update role
  return workspaceMemberRepository.updateMemberRole(
    workspaceId,
    targetUserId,
    newRole
  );
};

export const removeWorkspaceMemberService = async (
  workspaceId: string,
  targetUserId: string,
  requesterId: string
) => {
  // 1. Check whether workspace exists
  const workspace = await workspaceRepository.findWorkspaceById(
    workspaceId
  );

  if (!workspace) {
    throw new AppError("Workspace not found", 404);
  }

  // 2. Check requester's membership
  const requesterMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      requesterId
    );

  if (!requesterMembership) {
    throw new AppError("You are not a member of this workspace", 403);
  }

  // 3. Only OWNER and ADMIN can remove members
  if (
    requesterMembership.role !== "OWNER" &&
    requesterMembership.role !== "ADMIN"
  ) {
    throw new AppError("You cannot remove workspace members", 403);
  }

  // 4. Prevent removing yourself
  if (requesterId === targetUserId) {
    throw new AppError("You cannot remove yourself from this workspace", 403);
  }

  // 5. Check target member
  const targetMembership =
    await workspaceRepository.findWorkspaceMembership(
      workspaceId,
      targetUserId
    );

  if (!targetMembership) {
    throw new AppError("Workspace member not found", 404);
  }

  // 6. OWNER cannot be removed
  if (targetMembership.role === "OWNER") {
    throw new AppError("Cannot remove the workspace owner", 403);
  }

  // 7. ADMIN can remove only regular members
  if (
    requesterMembership.role === "ADMIN" &&
    targetMembership.role !== "MEMBER"
  ) {
    throw new AppError("Admins can only remove regular members", 403);
  }

  // 8. Remove member
  return workspaceMemberRepository.removeWorkspaceMember(
    workspaceId,
    targetUserId
  );
};
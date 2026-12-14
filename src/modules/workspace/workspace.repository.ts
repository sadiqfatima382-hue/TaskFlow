import { prisma } from "../../config/prisma.js";

export const createWorkspace = async (
  name: string,
  type: "PERSONAL" | "TEAM",
  userId: string
) => {
  return prisma.workspace.create({
    data: {
      name,
      type,
      createdById: userId,

      members: {
        create: {
          userId,
          role: "OWNER",
        },
      },
    },
    include: {
      members: true,
    },
  });
};

export const findWorkspaceById = async (workspaceId: string) => {
  return prisma.workspace.findUnique({
    where: {
      id: workspaceId,
    },
    include: {
      members: true,
    },
  });
};

export const findWorkspacesByUserId = async (userId: string) => {
  return prisma.workspace.findMany({
    where: {
      members: {
        some: {
          userId,
        },
      },
    },
    include: {
      members: true,
    },
  });
};

export const findWorkspaceMembership = async (
  workspaceId: string,
  userId: string
) => {
  return prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId,
        workspaceId,
      },
    },
  });
};

export const updateWorkspace = async (
  workspaceId: string,
  data: { name?: string }
) => {
  return prisma.workspace.update({
    where: {
      id: workspaceId,
    },
    data,
  });
};

export const deleteWorkspace = async (workspaceId: string) => {
  return prisma.workspace.delete({
    where: {
      id: workspaceId,
    },
  });
};
import { prisma } from "../../config/prisma.js";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
};

export const addWorkspaceMember = async (
  workspaceId: string,
  userId: string,
  role: "ADMIN" | "MEMBER"
) => {
  return prisma.workspaceMember.create({
    data: {
      workspaceId,
      userId,
      role,
    },
  });
};

export const findWorkspaceMembers = async (workspaceId: string) => {
  return prisma.workspaceMember.findMany({
    where: {
      workspaceId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          avatar: true,
        },
      },
    },
  });
};

export const updateMemberRole = async (
  workspaceId: string,
  userId: string,
  role: "ADMIN" | "MEMBER"
) => {
  return prisma.workspaceMember.update({
    where: {
      userId_workspaceId: {
        userId,
        workspaceId,
      },
    },
    data: {
      role,
    },
  });
};

export const removeWorkspaceMember = async (
  workspaceId: string,
  userId: string
) => {
  return prisma.workspaceMember.delete({
    where: {
      userId_workspaceId: {
        userId,
        workspaceId,
      },
    },
  });
};
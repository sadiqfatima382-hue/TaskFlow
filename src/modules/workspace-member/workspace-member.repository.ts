import {prisma} from "../../config/prisma.js";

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
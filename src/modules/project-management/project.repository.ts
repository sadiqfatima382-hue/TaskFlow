import {prisma} from "../../config/prisma.js";

export const createProject = async (
  name: string,
  description: string | undefined,
  workspaceId: string,
  createdById: string
) => {
  return prisma.project.create({
    data: {
      name,
      description,
      workspaceId,
      createdById,
    },
  });
};
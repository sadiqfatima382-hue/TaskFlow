import { prisma } from "../../config/prisma.js";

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

export const findProjectsByWorkspaceId = async (
    workspaceId: string
) => {
    return prisma.project.findMany({
        where: {
            workspaceId,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
};

export const findProjectById = async (projectId: string) => {
  return prisma.project.findUnique({
    where: {
      id: projectId,
    },
  });
};
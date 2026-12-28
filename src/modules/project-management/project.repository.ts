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

export const updateProject = async (
  projectId: string,
  data: {
    name?: string;
    description?: string | null;
    status?: "PLANNED" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
  }
) => {
  return prisma.project.update({
    where: {
      id: projectId,
    },
    data,
  });
};

export const deleteProject = async (projectId: string) => {
  return prisma.project.delete({
    where: {
      id: projectId,
    },
  });
};
import {prisma} from "../../config/prisma.js";

export const createCategory = async (
  name: string,
  color: string | undefined,
  workspaceId: string
) => {
  return prisma.category.create({
    data: {
      name,
      color,
      workspaceId,
    },
  });
};

export const findCategoriesByWorkspaceId = async (
  workspaceId: string
) => {
  return prisma.category.findMany({
    where: {
      workspaceId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const findCategoryById = async (categoryId: string) => {
  return prisma.category.findUnique({
    where: {
      id: categoryId,
    },
  });
};

export const updateCategory = async (
  categoryId: string,
  data: {
    name?: string;
    color?: string | null;
  }
) => {
  return prisma.category.update({
    where: {
      id: categoryId,
    },
    data,
  });
};

export const deleteCategory = async (categoryId: string) => {
  return prisma.category.delete({
    where: {
      id: categoryId,
    },
  });
};
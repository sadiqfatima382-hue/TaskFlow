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
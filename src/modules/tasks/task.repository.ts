
import {prisma} from "../../config/prisma.js";

// 1. Create Task
export const createTask = async (data: {
  title: string;
  description?: string;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  dueDate?: Date;
  projectId: string;
  categoryId?: string;
  assignedToId?: string;
  createdById: string;
}) => {
  return prisma.task.create({
    data,
    include: {
      project: true,
      category: true,
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

// 2. Get All Tasks by Project ID
export const findTasksByProjectId = async (projectId: string) => {
  return prisma.task.findMany({
    where: { projectId },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

// 3. Get Single Task by ID
export const findTaskById = async (taskId: string) => {
  return prisma.task.findUnique({
    where: { id: taskId },
    include: {
      project: true,
      category: true,
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

// 4. Update Task
export const updateTask = async (
  taskId: string,
  data: {
    title?: string;
    description?: string | null;
    status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
    priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    dueDate?: Date | null;
    categoryId?: string | null;
    assignedToId?: string | null;
  }
) => {
  return prisma.task.update({
    where: { id: taskId },
    data,
  });
};

// 5. Delete Task
export const deleteTask = async (taskId: string) => {
  return prisma.task.delete({
    where: { id: taskId },
  });
};

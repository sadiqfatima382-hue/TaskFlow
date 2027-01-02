import * as taskRepository from "./task.repository.js";
import * as projectRepository from "../project-management/project.repository.js";
import * as categoryRepository from "../category/category.repository.js";
import * as workspaceRepository from "../workspace/workspace.repository.js";
import AppError from "../utils/app.error.js";


export const createTaskService = async (
  data: {
    title: string;
    description?: string;
    priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    dueDate?: Date;
    projectId: string;
    categoryId?: string;
    assignedToId?: string;
  },
  requesterId: string
) => {
  // 1. Check whether project exists
  const project = await projectRepository.findProjectById(
    data.projectId
  );

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Validate task title
  const trimmedTitle = data.title.trim();

  if (!trimmedTitle) {
    throw new AppError("Task title is required", 400);
  }

  // 4. Check category if provided
  if (data.categoryId) {
    const category = await categoryRepository.findCategoryById(
      data.categoryId
    );

    if (!category) {
      throw new AppError("Category not found", 404);
    }

    if (category.workspaceId !== project.workspaceId) {
      throw new AppError(
        "Category does not belong to this workspace",
        400
      );
    }
  }

  // 5. Check assigned user if provided
  if (data.assignedToId) {
    const assignedMembership =
      await workspaceRepository.findWorkspaceMembership(
        project.workspaceId,
        data.assignedToId
      );

    if (!assignedMembership) {
      throw new AppError(
        "Assigned user is not a member of this workspace",
        400
      );
    }
  }

  // 6. Create task
  return taskRepository.createTask({
    ...data,
    title: trimmedTitle,
    createdById: requesterId,
  });
};

export const getTasksByProjectService = async (
  projectId: string,
  requesterId: string
) => {
  // 1. Check whether project exists
  const project = await projectRepository.findProjectById(projectId);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Retrieve all project tasks
  return taskRepository.findTasksByProjectId(projectId);
};

export const getTaskByIdService = async (
  taskId: string,
  requesterId: string
) => {
  // 1. Check whether task exists
  const task = await taskRepository.findTaskById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      task.project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Return task
  return task;
};


export const updateTaskService = async (
  taskId: string,
  requesterId: string,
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
  // 1. Check whether task exists
  const task = await taskRepository.findTaskById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      task.project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Check update permission
  const isCreator = task.createdById === requesterId;
  const isOwnerOrAdmin =
    membership.role === "OWNER" ||
    membership.role === "ADMIN";

  if (!isCreator && !isOwnerOrAdmin) {
    throw new AppError(
      "You are not allowed to update this task",
      403
    );
  }

  // 4. Validate title if provided
  if (data.title !== undefined) {
    data.title = data.title.trim();

    if (!data.title) {
      throw new AppError("Task title cannot be empty", 400);
    }
  }

  // 5. Validate category if provided
  if (data.categoryId) {
    const category = await categoryRepository.findCategoryById(
      data.categoryId
    );

    if (!category) {
      throw new AppError("Category not found", 404);
    }

    if (category.workspaceId !== task.project.workspaceId) {
      throw new AppError(
        "Category does not belong to this workspace",
        400
      );
    }
  }

  // 6. Validate assigned user if provided
  if (data.assignedToId) {
    const assignedMembership =
      await workspaceRepository.findWorkspaceMembership(
        task.project.workspaceId,
        data.assignedToId
      );

    if (!assignedMembership) {
      throw new AppError(
        "Assigned user is not a member of this workspace",
        400
      );
    }
  }

  // 7. Update task
  return taskRepository.updateTask(taskId, data);
};

export const deleteTaskService = async (
  taskId: string,
  requesterId: string
) => {
  // 1. Check whether task exists
  const task = await taskRepository.findTaskById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  // 2. Check workspace membership
  const membership =
    await workspaceRepository.findWorkspaceMembership(
      task.project.workspaceId,
      requesterId
    );

  if (!membership) {
    throw new AppError(
      "You are not a member of this workspace",
      403
    );
  }

  // 3. Check delete permission
  const isCreator = task.createdById === requesterId;

  const isOwnerOrAdmin =
    membership.role === "OWNER" ||
    membership.role === "ADMIN";

  if (!isCreator && !isOwnerOrAdmin) {
    throw new AppError(
      "You are not allowed to delete this task",
      403
    );
  }

  // 4. Delete task
  return taskRepository.deleteTask(taskId);
};
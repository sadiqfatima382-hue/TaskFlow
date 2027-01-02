import type { Request, Response, NextFunction } from "express";
import * as taskService from "./task.service.js";

export const createTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId } = req.params;

    if (typeof projectId !== "string") {
      throw new Error("Invalid project ID");
    }

    const task = await taskService.createTaskService(
      {
        ...req.body,
        projectId,
      },
      req.user!.id
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const getTasksByProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId } = req.params;

    if (typeof projectId !== "string") {
      throw new Error("Invalid project ID");
    }

    const tasks = await taskService.getTasksByProjectService(
      projectId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string") {
      throw new Error("Invalid task ID");
    }

    const task = await taskService.getTaskByIdService(
      taskId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Task retrieved successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string") {
      throw new Error("Invalid task ID");
    }

    const task = await taskService.updateTaskService(
      taskId,
      req.user!.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string") {
      throw new Error("Invalid task ID");
    }

    await taskService.deleteTaskService(
      taskId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
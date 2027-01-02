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
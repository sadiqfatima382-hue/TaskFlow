import type { Request, Response, NextFunction } from "express";
import * as workspaceService from "./workspace.service.js";
import AppError from "../utils/app.error.js";

export const createWorkspace = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, type } = req.body;

        const userId = req.user!.id;

        const workspace = await workspaceService.createWorkspaceService(
            name,
            type,
            userId
        );

        res.status(201).json({
            success: true,
            message: "Workspace created successfully",
            data: workspace,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating workspace",
            data: null,
        });
    }
};

export const getWorkspace = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const workspaceId = req.params.workspaceId;

        if (typeof workspaceId !== "string") {
            throw new AppError("Invalid workspace ID", 400);
        }

        const userId = req.user!.id;

        const workspace = await workspaceService.getWorkspaceService(
            workspaceId,
            userId
        );

        res.status(200).json({
            success: true,
            message: "Workspace fetched successfully",
            data: workspace,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching workspace",
            data: null,
        });
    }
}

export const updateWorkspace = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const workspaceId = req.params.workspaceId;

        if (typeof workspaceId !== "string") {
            throw new AppError("Invalid workspace ID", 400);
        }

        const userId = req.user!.id;
        const { name } = req.body;

        const workspace = await workspaceService.updateWorkspaceService(
            workspaceId,
            userId,
            { name }
        );

        res.status(200).json({
            success: true,
            message: "Workspace updated successfully",
            data: workspace,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating workspace",
            data: null,
        });
    }
};

export const deleteWorkspace = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const workspaceId = req.params.workspaceId;

        if (typeof workspaceId !== "string") {
            throw new AppError("Invalid workspace ID", 400);
        }

        const userId = req.user!.id;

        await workspaceService.deleteWorkspaceService(
            workspaceId,
            userId
        );

        res.status(200).json({
            success: true,
            message: "Workspace deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting workspace",
            data: null,
        });
    }
};
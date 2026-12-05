
import type { Request, Response, NextFunction } from "express";

import { userService } from "./user.service.js";

interface RegisterUserBody {
  name: string;
  email: string;
  password: string;
}
interface LoginUserBody {
  email: string;
  password: string;
}
interface RefreshTokenBody {
  refreshToken: string;
}
class UserController {
  registerUser = async (
    req: Request<{}, {}, RegisterUserBody>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await userService.registerUser(req.body);

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message,

      });
    }
  };

  getUserById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await userService.getUserById(req.params.id);

      res.status(200).json({
        success: true,
        message: "User retrieved successfully",
        data: user,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  loginUser = async (
    req: Request<object, object, LoginUserBody>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await userService.loginUser(req.body);

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
    }
  };

  refreshAccessToken = async (
  req: Request<object, object, RefreshTokenBody>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await userService.refreshAccessToken(
      req.body.refreshToken
    );

    res.status(200).json({
      success: true,
      message: "Tokens refreshed successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
  }
};


logoutUser = async (
  req: Request<object, object, RefreshTokenBody>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await userService.logoutUser(
      req.body.refreshToken
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
     res.status(400).json({
        success: false,
        message: (error as Error).message,
      });
  }
};

}

export const userController = new UserController();

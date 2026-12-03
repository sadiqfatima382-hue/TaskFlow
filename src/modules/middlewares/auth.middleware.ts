
import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/token.js";
import { userRepository } from "../user/user.repository.js";
import AppError from "../utils/app.error.js";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // 1. Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Access token is missing", 401);
    }

    // 2. Extract token
    const accessToken = authHeader.split(" ")[1];

    if (!accessToken) {
      throw new AppError("Access token is missing", 401);
    }

    // 3. Verify token
    const decoded = verifyAccessToken(accessToken);

    // 4. Find user in database
    const user = await userRepository.findUserById(decoded.userId);

    if (!user) {
      throw new AppError("User not found", 401);
    }

    // 5. Attach authenticated user to request
    req.user = user;

    // 6. Continue to controller
    next();
  } catch (error) {
    next(error);
  }
};

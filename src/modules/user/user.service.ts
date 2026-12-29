import bcrypt from "bcrypt";
import { userRepository } from "./user.repository.js";
import AppError from "../utils/app.error.js";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/token.js";
import { refreshTokenRepository } from "./refresh-token.repository.js";
interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}
interface LoginUserInput {
  email: string;
  password: string;
}

class UserService {
  async registerUser(data: RegisterUserInput) {
    const name = data.name.trim();
    const email = data.email.trim().toLowerCase();

    const existingUser = await userRepository.findUserByEmail(email);
    if (existingUser) {
      throw new AppError("User with this email already exists.", 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await userRepository.createUser({
      name,
      email,
      passwordHash: hashedPassword,
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async getUserById(id: string) {
    const user = await userRepository.findUserById(id);
    if (!user) {
      throw new AppError("User not found.", 404);
    }
    return user;
  }

  async loginUser(data: LoginUserInput) {
    const email = data.email.trim().toLowerCase();

    const user = await userRepository.findUserByEmail(email);

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    // Generate both tokens
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    // Hash the refresh token before storing it
    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // Calculate refresh token expiration (7 days)
    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    // Save hashed refresh token in database
    await refreshTokenRepository.createRefreshToken(
      user.id,
      tokenHash,
      expiresAt
    );

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
      accessToken,
      refreshToken,
    };
  }


  async refreshAccessToken(refreshToken: string) {
    // 1. Verify the refresh token's signature and expiration
    let decoded: { userId: string };

    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch {
      throw new AppError("Invalid or expired refresh token", 401);
    }

    // 2. Hash the received refresh token
    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // 3. Find its database record
    const storedToken =
      await refreshTokenRepository.findByTokenHash(tokenHash);

    // 4. Check whether the token exists and belongs to this user
    if (!storedToken || storedToken.userId !== decoded.userId) {
      throw new AppError("Invalid refresh token", 401);
    }

    // 5. Check whether the token has expired or been revoked
    if (storedToken.revokedAt || storedToken.expiresAt <= new Date()) {
      throw new AppError("Refresh token has expired or been revoked", 401);
    }

    // 6. Generate new tokens
    const newAccessToken = generateAccessToken(decoded.userId);
    const newRefreshToken = generateRefreshToken(decoded.userId);

    // 7. Hash the new refresh token
    const newTokenHash = crypto
      .createHash("sha256")
      .update(newRefreshToken)
      .digest("hex");

    // 8. Calculate its expiration (7 days)
    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    // 9. Atomically revoke the old token and save the new one
    const rotated =
      await refreshTokenRepository.rotateRefreshToken(
        storedToken.id,
        decoded.userId,
        newTokenHash,
        expiresAt
      );

    if (!rotated) {
      throw new AppError("Refresh token is no longer valid", 401);
    }

    // 10. Return the new tokens
    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }


  async logoutUser(refreshToken: string) {
    // 1. Hash the received refresh token
    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // 2. Find the token in the database
    const storedToken =
      await refreshTokenRepository.findByTokenHash(tokenHash);

    // 3. Revoke it if it exists and is not already revoked
    if (storedToken && !storedToken.revokedAt) {
      await refreshTokenRepository.revokeRefreshToken(
        storedToken.id
      );
    }

    return {
      message: "Logout successful",
    };
  }

}

export const userService = new UserService();
import bcrypt from "bcrypt";
import { userRepository } from "./user.repository.js";
import AppError from "../utils/app.error.js";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { generateAccessToken, generateRefreshToken, } from "../utils/token.js";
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
}

export const userService = new UserService();
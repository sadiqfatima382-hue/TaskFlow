
import jwt from "jsonwebtoken";

// Payload stored inside our JWT
interface TokenPayload {
  userId: string;
}

// Generate access token
export const generateAccessToken = (userId: string): string => {
  const secret = process.env.ACCESS_TOKEN_SECRET;

  if (!secret) {
    throw new Error("ACCESS_TOKEN_SECRET is not configured");
  }

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "15m" }
  );
};

// Generate refresh token
export const generateRefreshToken = (userId: string): string => {
  const secret = process.env.REFRESH_TOKEN_SECRET;

  if (!secret) {
    throw new Error("REFRESH_TOKEN_SECRET is not configured");
  }

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "7d" }
  );
};

// Verify access token
export const verifyAccessToken = (token: string): TokenPayload => {
  const secret = process.env.ACCESS_TOKEN_SECRET;

  if (!secret) {
    throw new Error("ACCESS_TOKEN_SECRET is not configured");
  }

  return jwt.verify(token, secret) as TokenPayload;
};

// Verify refresh token
export const verifyRefreshToken = (token: string): TokenPayload => {
  const secret = process.env.REFRESH_TOKEN_SECRET;

  if (!secret) {
    throw new Error("REFRESH_TOKEN_SECRET is not configured");
  }

  return jwt.verify(token, secret) as TokenPayload;
};


import { prisma } from "../../config/prisma.js";

class RefreshTokenRepository {
  // Store a hashed refresh token
  async createRefreshToken(
    userId: string,
    tokenHash: string,
    expiresAt: Date
  ) {
    return prisma.refreshToken.create({
      data: {
        tokenHash,
        expiresAt,
        userId,
      },
    });
  }

  // Find a refresh token using its hash
  async findByTokenHash(tokenHash: string) {
    return prisma.refreshToken.findUnique({
      where: { tokenHash },
    });
  }

  // Revoke a refresh token
  async revokeRefreshToken(id: string) {
    return prisma.refreshToken.update({
      where: { id },
      data: {
        revokedAt: new Date(),
      },
    });
  }
}

export const refreshTokenRepository =
  new RefreshTokenRepository();

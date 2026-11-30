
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

  // Atomically revoke the old token and store the new one
  async rotateRefreshToken(
    oldTokenId: string,
    userId: string,
    newTokenHash: string,
    expiresAt: Date
  ) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.refreshToken.updateMany({
        where: {
          id: oldTokenId,
          userId,
          revokedAt: null,
          expiresAt: {
            gt: new Date(),
          },
        },
        data: {
          revokedAt: new Date(),
        },
      });

      // Ensure the old token was not already used or expired
      if (result.count !== 1) {
        return false;
      }

      await tx.refreshToken.create({
        data: {
          userId,
          tokenHash: newTokenHash,
          expiresAt,
        },
      });

      return true;
    });
  }
}

export const refreshTokenRepository =
  new RefreshTokenRepository();

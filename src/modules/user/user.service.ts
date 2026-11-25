import bcrypt from "bcrypt";
import {userRepository} from "./user.repository.js";
import AppError from "../utils/app.error.js";
import jwt from "jsonwebtoken";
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
       throw new AppError("User with this email already exists.",409);
     }

     const hashedPassword = await bcrypt.hash(data.password, 10);
     const user = await userRepository.createUser({
       name,
       email,
       passwordHash: hashedPassword,
     });

     return{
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
            throw new AppError("User not found.",404);
        }
        return user;
    }

    async loginUser(data: LoginUserInput) {
  const email = data.email.trim().toLowerCase();

  // Find user by email
  const user = await userRepository.findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Compare entered password with stored password hash
  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET!,
    { expiresIn: "1d" }
  );

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
    },
    token,
  };
}
}

export const userService = new UserService();
import { Router } from "express";
import { userController } from "./user.controller.js";
import { registerUserSchema, loginUserSchema, refreshTokenSchema } from "./user.validation.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
const router = Router();

router.post("/register", validate(registerUserSchema), userController.registerUser);

router.post("/refresh", validate(refreshTokenSchema), userController.refreshAccessToken);

router.post("/login", validate(loginUserSchema), userController.loginUser);

router.post("/logout", validate(refreshTokenSchema), userController.logoutUser);

router.get("/:id", authenticate, userController.getUserById);

export default router;

import express from "express";
import userRoutes from "./modules/user/user.routes.js";
import { errorMiddleware } from "./modules/middlewares/error.middleware.js";
import workspaceRoutes from "./modules/workspace/workspace.routes.js";
import workspaceMemberRoutes from "./modules/workspace-member/workspace-member.route.js";
import projectRoutes from "./modules/project-management/project.routes.js";
import categoryRoutes from "./modules/category/category.routes.js";
const app = express();

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API is running",
  });
});

// User routes
app.use("/api/users", userRoutes);
app.use("/api/workspaces", workspaceRoutes);
app.use("/api/workspace-members", workspaceMemberRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/categories", categoryRoutes);
// Global error handler
app.use(errorMiddleware);
export default app;

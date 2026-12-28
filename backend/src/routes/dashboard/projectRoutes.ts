import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  getProjectsByUserId,
} from "../../controllers/dashboard/projectController.js";
import { verifyToken } from "../../middleware/verifyToken.js";

const projectRouter = express.Router();

projectRouter.get("/getProjectsByUserId", verifyToken, getProjectsByUserId);
projectRouter.get("/", verifyToken, getProjects);
projectRouter.get("/:projectId", verifyToken, getProjectById);
projectRouter.post("/", verifyToken, createProject);

export default projectRouter;

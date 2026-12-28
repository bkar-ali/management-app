import express from "express";
import { verifyToken } from "../../middleware/verifyToken.js";
import {
  createTask,
  gettasks,
  updateTaskStatus,
  getUserTasks,
} from "../../controllers/dashboard/taskController.js";

const taskRouter = express.Router();

taskRouter.use(verifyToken);

taskRouter.get("/", gettasks);
taskRouter.post("/", createTask);
taskRouter.patch("/:taskId/status", updateTaskStatus);
taskRouter.get("/user/:userId", getUserTasks);

export default taskRouter;

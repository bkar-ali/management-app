import express from "express";
import { verifyToken } from "../../middleware/verifyToken.js";
import { getTeams } from "../../controllers/dashboard/teamController.js";
const teamRouter = express.Router();

teamRouter.use(verifyToken);

teamRouter.get("/", getTeams);

export default teamRouter;

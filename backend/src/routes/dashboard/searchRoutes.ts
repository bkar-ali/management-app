import express from "express";
import { verifyToken } from "../../middleware/verifyToken.js";
import { search } from "../../controllers/dashboard/searchController.js";

const searchRouter = express.Router();

searchRouter.use(verifyToken);

searchRouter.get("/", search);

export default searchRouter;

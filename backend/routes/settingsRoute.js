import express from "express";
import { getPublicSettings, updateSettings } from "../controllers/settingsController.js";
import { authenticate, requireRole } from "../middleware/authRole.js";

const settingsRouter = express.Router();

settingsRouter.get("/public", getPublicSettings);
settingsRouter.put("/", authenticate, requireRole("admin"), updateSettings);

export default settingsRouter;

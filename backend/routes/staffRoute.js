import express from 'express';
import { registerStaff, loginStaff, getStaffProfile } from '../controllers/staffController.js';
import { authenticate } from '../middleware/authRole.js';

const staffRouter = express.Router();

staffRouter.post("/register", registerStaff);
staffRouter.post("/login", loginStaff);
staffRouter.get("/profile", authenticate, getStaffProfile);

export default staffRouter;

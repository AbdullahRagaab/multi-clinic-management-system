import express from 'express';
import { registerStaff, loginStaff, getStaffProfile, createPatient } from '../controllers/staffController.js';
import { authenticate, requireRole } from '../middleware/authRole.js';
import { authLimiter } from '../middleware/rateLimit.js';
import { requireStrings } from '../middleware/validate.js';

const staffRouter = express.Router();

// only the admin can create receptionist accounts (was public)
staffRouter.post("/register", authLimiter, authenticate, requireRole('admin'), requireStrings("name", "email", "password", "branchId"), registerStaff);
staffRouter.post("/login", authLimiter, requireStrings("email", "password"), loginStaff);
staffRouter.get("/profile", authenticate, requireRole("receptionist"), getStaffProfile);
// reception adds a walk-in patient at the desk
staffRouter.post("/patient", authenticate, requireRole("receptionist"), requireStrings("name", "email", "password", "phone"), createPatient);

export default staffRouter;

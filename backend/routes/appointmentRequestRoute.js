import express from "express";
import {
    createAppointmentRequest,
    getMyAppointmentRequests,
    getPendingRequestsForBranch,
    reviewAppointmentRequest,
    checkInAppointment,
    getConfirmedAppointmentsForBranch,
} from "../controllers/appointmentRequestController.js";
import { authenticate, requireRole } from "../middleware/authRole.js";

const appointmentRequestRouter = express.Router();

appointmentRequestRouter.post(
    "/create",
    authenticate,
    requireRole("patient"),
    createAppointmentRequest
);

appointmentRequestRouter.get(
    "/my-requests",
    authenticate,
    requireRole("patient"),
    getMyAppointmentRequests
);

appointmentRequestRouter.get(
    "/pending",
    authenticate,
    requireRole("receptionist"),
    getPendingRequestsForBranch
);

// Specific named routes MUST come before parameterized /:id routes
appointmentRequestRouter.get(
    "/appointments/confirmed",
    authenticate,
    requireRole("receptionist"),
    getConfirmedAppointmentsForBranch
);

appointmentRequestRouter.patch(
    "/:id/review",
    authenticate,
    requireRole("receptionist"),
    reviewAppointmentRequest
);

appointmentRequestRouter.patch(
    "/:appointmentId/check-in",
    authenticate,
    requireRole("receptionist"),
    checkInAppointment
);

export default appointmentRequestRouter;


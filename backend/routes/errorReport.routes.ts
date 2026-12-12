import { Router } from "express";
import rateLimit from "express-rate-limit";
import { optionalAuthMiddleware } from "../middleware/optionalAuth";
import { authMiddleware } from "../middleware/auth";
import {
    submitErrorReport,
    getErrorReports,
    updateReportStatus,
    requireModerator,
} from "../controllers/errorReport.controller";

const router = Router();

// Rate limiter for submitting error reports to prevent flooding & Cloudinary quota abuse
const reportLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // 10 submissions per 15 minutes per IP
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, msg: "Too many reports submitted. Please wait a moment." },
});

// Client submits a bug report or error telemetry (supports both authenticated and unauthenticated crashes)
router.post("/report", reportLimiter, optionalAuthMiddleware, submitErrorReport);

// Admin view and manage reports
router.get("/reports", authMiddleware, requireModerator, getErrorReports);
router.patch("/reports/:id/status", authMiddleware, requireModerator, updateReportStatus);

export default router;

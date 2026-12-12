import { Router } from "express";
import {
  registerUser,
  loginUser,
  googleAuth,
  logoutUser,
  changePassword,
  requestPasswordReset,
  confirmPasswordReset,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth";
import {
  loginLimiter,
  registerLimiter,
  passwordResetLimiter,
} from "../middleware/authLimiter";

const router = Router();

router.post("/register", registerLimiter, registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/phone/register", registerLimiter, registerUser);
router.post("/phone/login", loginLimiter, loginUser);
router.post("/google", loginLimiter, googleAuth);
router.post("/logout", authMiddleware, logoutUser);
router.post("/change-password", authMiddleware, changePassword);
router.post("/password-reset/request", passwordResetLimiter, requestPasswordReset);
router.post("/password-reset/confirm", passwordResetLimiter, confirmPasswordReset);

export default router;

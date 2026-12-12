import { rateLimit } from "express-rate-limit";

// Login / signup / OTP: max 5 attempts per minute per IP (+ identifier throttling in controller)
export const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    msg: "Too many authentication attempts. Please wait a minute and try again.",
  },
});

// Registration: max 5 attempts per minute per IP
export const registerLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    msg: "Too many registration attempts. Please try again shortly.",
  },
});

// Password reset: max 3 attempts per hour per IP
export const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    msg: "Too many password reset requests. Please try again after 1 hour.",
  },
});

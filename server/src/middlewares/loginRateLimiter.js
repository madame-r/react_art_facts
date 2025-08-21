
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // maximum 5 tentatives
  message: {
    status: 429,
    error: "Too many login attempts. Please try again in 15 minutes."
  },
  standardHeaders: true, // retour des headers rate-limit
  legacyHeaders: false,   // désactive les headers X-RateLimit-*
});

export default loginLimiter;

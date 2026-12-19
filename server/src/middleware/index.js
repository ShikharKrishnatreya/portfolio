import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import multer from "multer";
import { rateLimit } from "express-rate-limit";
import { env } from "../config/env.js";

export const COOKIE = "pf_admin";

export function isAdmin(req) {
  const token = req.cookies?.[COOKIE];
  if (!token) return false;
  try {
    return jwt.verify(token, env.jwtSecret).role === "admin";
  } catch {
    return false;
  }
}

export function requireAdmin(req, res, next) {
  if (isAdmin(req)) return next();
  res.status(401).json({ error: "Please sign in as administrator." });
}

/** Validate req.body with a zod schema; replaces body with the cleaned data. */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    const issue = result.error.issues[0];
    return res.status(400).json({ error: issue.message, field: issue.path.join(".") });
  }
  req.body = result.data;
  next();
};

export function validId(req, res, next) {
  if (mongoose.isValidObjectId(req.params.id)) return next();
  res.status(404).json({ error: "Not found" });
}

const limiter = (limit, minutes, error, extra = {}) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error },
    ...extra,
  });

// 5 wrong passwords per 15 minutes; successful sign-ins don't count
export const loginLimiter = limiter(5, 15, "Too many attempts. Try again in 15 minutes.", {
  skipSuccessfulRequests: true,
});
export const contactLimiter = limiter(30, 15, "Too many messages right now. Please try again later.");

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = /^image\/(png|jpe?g|webp|gif)$/.test(file.mimetype) || file.mimetype === "application/pdf";
    cb(ok ? null : new Error("Only PNG, JPG, WebP, GIF or PDF files are allowed"), ok);
  },
});

import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { verify } from "otplib";
import { env } from "../config/env.js";
import { COOKIE, isAdmin, loginLimiter, validate } from "../middleware/index.js";
import { loginSchema } from "../validators.js";

const r = Router();
const WEEK = 7 * 24 * 60 * 60 * 1000;
const cookieOpts = { httpOnly: true, sameSite: "lax", secure: env.isProd, path: "/" };

r.get("/me", (req, res) => {
  res.json({ admin: isAdmin(req), twoFactor: Boolean(env.adminTotpSecret) });
});

r.post("/login", loginLimiter, validate(loginSchema), async (req, res) => {
  if (!env.adminPasswordHash) {
    return res.status(503).json({ error: "Admin sign-in isn't set up yet. Run npm run hash-password on the server." });
  }
  const ok = await bcrypt.compare(req.body.password, env.adminPasswordHash);
  if (!ok) return res.status(401).json({ error: "That password is incorrect." });

  if (env.adminTotpSecret) {
    if (!req.body.code) return res.status(401).json({ error: "Enter the 6-digit code from your authenticator app.", needCode: true });
    const result = await verify({ secret: env.adminTotpSecret, token: req.body.code, epochTolerance: 30 });
    if (!result.valid) return res.status(401).json({ error: "That code is incorrect or expired.", needCode: true });
  }

  const token = jwt.sign({ role: "admin" }, env.jwtSecret, { expiresIn: "7d" });
  res.cookie(COOKIE, token, { ...cookieOpts, maxAge: WEEK });
  res.json({ ok: true });
});

r.post("/logout", (req, res) => {
  res.clearCookie(COOKIE, cookieOpts);
  res.json({ ok: true });
});

export default r;

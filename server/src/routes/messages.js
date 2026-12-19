import { Router } from "express";
import { z } from "zod";
import { Message } from "../models/index.js";
import { contactLimiter, requireAdmin, validate, validId } from "../middleware/index.js";
import { messageSchema } from "../validators.js";

const r = Router();

// Public: the Mail window's contact form
r.post("/", contactLimiter, validate(messageSchema), async (req, res) => {
  const { website, ...data } = req.body; // drop the honeypot field
  await Message.create(data);
  res.status(201).json({ ok: true });
});

// Admin only
r.get("/", requireAdmin, async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }).limit(500).lean());
});

r.patch("/:id", requireAdmin, validId, validate(z.object({ read: z.boolean() })), async (req, res) => {
  const doc = await Message.findByIdAndUpdate(req.params.id, { read: req.body.read }, { returnDocument: "after" }).lean();
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json(doc);
});

r.delete("/:id", requireAdmin, validId, async (req, res) => {
  const doc = await Message.findByIdAndDelete(req.params.id).lean();
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

export default r;

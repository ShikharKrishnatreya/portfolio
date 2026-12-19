import { Router } from "express";
import { requireAdmin, upload } from "../middleware/index.js";
import { cloudinaryReady, uploadBuffer } from "../config/cloudinary.js";

const r = Router();

// POST /api/upload  (form field "file") → { url, publicId }
r.post("/", requireAdmin, upload.single("file"), async (req, res) => {
  if (!cloudinaryReady) {
    return res.status(503).json({ error: "Uploads aren't set up: add your CLOUDINARY_* keys to server/.env." });
  }
  if (!req.file) return res.status(400).json({ error: "No file received." });
  const result = await uploadBuffer(req.file.buffer);
  res.status(201).json({ url: result.secure_url, publicId: result.public_id });
});

export default r;

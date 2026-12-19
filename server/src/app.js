import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import multer from "multer";
import { env } from "./config/env.js";
import { Achievement, Project, Publication, SkillCategory } from "./models/index.js";
import { crudRouter } from "./routes/crud.js";
import { achievementSchema, projectSchema, publicationSchema, skillSchema } from "./validators.js";
import authRoutes from "./routes/auth.js";
import contentRoutes from "./routes/content.js";
import messageRoutes from "./routes/messages.js";
import uploadRoutes from "./routes/upload.js";

export function createApp() {
  const app = express();
  app.set("trust proxy", env.trustProxy);
  app.disable("x-powered-by");

  app.use(helmet());
  app.use(cors({ origin: env.clientOrigins, credentials: true }));
  app.use(express.json({ limit: "200kb" }));
  app.use(cookieParser());

  app.get("/api/health", (req, res) => res.json({ ok: true }));
  app.use("/api/auth", authRoutes);
  app.use("/api", contentRoutes);
  app.use("/api/messages", messageRoutes);
  app.use("/api/upload", uploadRoutes);
  app.use("/api/projects", crudRouter(Project, projectSchema, { assetFields: ["cover"] }));
  app.use("/api/achievements", crudRouter(Achievement, achievementSchema, { assetFields: ["photo"] }));
  app.use("/api/publications", crudRouter(Publication, publicationSchema));
  app.use("/api/skills", crudRouter(SkillCategory, skillSchema));

  app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

  // Express 5 forwards errors from async handlers here automatically
  app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
      const msg = err.code === "LIMIT_FILE_SIZE" ? "Files must be under 8 MB." : err.message;
      return res.status(400).json({ error: msg });
    }
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON." });
    if (err.message?.startsWith("Only PNG")) return res.status(400).json({ error: err.message });
    console.error(err);
    res.status(500).json({ error: "Something went wrong on the server." });
  });

  return app;
}

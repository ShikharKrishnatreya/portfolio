import { Router } from "express";
import { Achievement, Profile, Project, Publication, SkillCategory } from "../models/index.js";
import { isAdmin, requireAdmin, validate } from "../middleware/index.js";
import { profileSchema } from "../validators.js";
import { deleteAsset } from "../config/cloudinary.js";

const r = Router();
const byOrder = { order: 1, createdAt: -1 };

// Everything the desktop needs, in one request. Hidden projects are included only for the admin.
r.get("/content", async (req, res) => {
  const admin = isAdmin(req);
  const [profile, projects, achievements, publications, skills] = await Promise.all([
    Profile.findOne({ key: "main" }).lean(),
    Project.find(admin ? {} : { visible: true }).sort(byOrder).lean(),
    Achievement.find().sort(byOrder).lean(),
    Publication.find().sort(byOrder).lean(),
    SkillCategory.find().sort(byOrder).lean(),
  ]);
  res.json({ profile, projects, achievements, publications, skills });
});

r.put("/profile", requireAdmin, validate(profileSchema), async (req, res) => {
  const before = await Profile.findOne({ key: "main" }).lean();
  const doc = await Profile.findOneAndUpdate({ key: "main" }, req.body, { returnDocument: "after", upsert: true }).lean();
  for (const f of ["photo", "resume"]) {
    const oldId = before?.[f]?.publicId;
    if (oldId && oldId !== doc[f]?.publicId) await deleteAsset(oldId);
  }
  res.json(doc);
});

export default r;

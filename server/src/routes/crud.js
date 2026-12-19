import { Router } from "express";
import { requireAdmin, validate, validId } from "../middleware/index.js";
import { reorderSchema } from "../validators.js";
import { deleteAsset } from "../config/cloudinary.js";

/**
 * Admin CRUD for an ordered collection.
 *   GET    /           list everything (admin)
 *   POST   /           create (new items go to the top)
 *   PUT    /reorder    { ids: [...] } saves a new order
 *   PUT    /:id        replace an item
 *   DELETE /:id        delete an item (and its uploaded files)
 * Public visitors read everything through GET /api/content instead.
 */
export function crudRouter(Model, schema, { assetFields = [] } = {}) {
  const r = Router();
  r.use(requireAdmin);

  r.get("/", async (req, res) => {
    res.json(await Model.find().sort({ order: 1, createdAt: -1 }).lean());
  });

  r.post("/", validate(schema), async (req, res) => {
    const first = await Model.findOne().sort({ order: 1 }).lean();
    const doc = await Model.create({ ...req.body, order: (first?.order ?? 1) - 1 });
    res.status(201).json(doc);
  });

  r.put("/reorder", validate(reorderSchema), async (req, res) => {
    await Model.bulkWrite(
      req.body.ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: i } } } }))
    );
    res.json({ ok: true });
  });

  r.put("/:id", validId, validate(schema), async (req, res) => {
    const before = await Model.findById(req.params.id).lean();
    if (!before) return res.status(404).json({ error: "Not found" });
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after", runValidators: true }).lean();
    for (const f of assetFields) {
      const oldId = before[f]?.publicId;
      if (oldId && oldId !== doc[f]?.publicId) await deleteAsset(oldId);
    }
    res.json(doc);
  });

  r.delete("/:id", validId, async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: "Not found" });
    for (const f of assetFields) await deleteAsset(doc[f]?.publicId);
    res.json({ ok: true });
  });

  return r;
}

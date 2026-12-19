// npm run seed          → fills an empty database with the starting content
// npm run seed -- --force → wipes portfolio content and re-adds it (messages are kept)
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { connectDB } from "../config/db.js";
import { Achievement, Profile, Project, Publication, SkillCategory } from "../models/index.js";
import * as data from "../seed-data.js";

if (!env.mongoUri) {
  console.error("✖ Set MONGODB_URI in server/.env first.");
  process.exit(1);
}

const force = process.argv.includes("--force");
await connectDB(env.mongoUri);

const sets = [
  [Profile, [data.profile]],
  [Project, data.projects],
  [Achievement, data.achievements],
  [Publication, data.publications],
  [SkillCategory, data.skills],
];

for (const [Model, docs] of sets) {
  if (force) await Model.deleteMany({});
  const count = await Model.countDocuments();
  if (count === 0) {
    await Model.insertMany(docs);
    console.log(`  + ${Model.modelName}: added ${docs.length}`);
  } else {
    console.log(`  = ${Model.modelName}: already has ${count}, skipped (use --force to reset)`);
  }
}

await mongoose.disconnect();
console.log("✔ Seed finished");

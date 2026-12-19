import { env, checkEnv } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { createApp } from "./app.js";

checkEnv();

try {
  await connectDB(env.mongoUri);
} catch (err) {
  console.error("✖ Could not connect to MongoDB:", err.message);
  console.error("  Check MONGODB_URI in server/.env and that your IP is allowed in Atlas → Network Access.");
  process.exit(1);
}

createApp().listen(env.port, () => {
  console.log(`✔ API running on http://localhost:${env.port}`);
});

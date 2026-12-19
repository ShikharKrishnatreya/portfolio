import dotenv from "dotenv";

dotenv.config({ quiet: true });

const isProd = process.env.NODE_ENV === "production";

export const env = {
  isProd,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || "",
  clientOrigins: (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET || "",
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || "",
  adminTotpSecret: process.env.ADMIN_TOTP_SECRET || "",
  trustProxy: Number(process.env.TRUST_PROXY ?? 1),
  cloudinary: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
    api_key: process.env.CLOUDINARY_API_KEY || "",
    api_secret: process.env.CLOUDINARY_API_SECRET || "",
  },
};

export function checkEnv() {
  const missing = [];
  if (!env.mongoUri) missing.push("MONGODB_URI");
  if (!env.jwtSecret || env.jwtSecret.length < 32) missing.push("JWT_SECRET (at least 32 characters)");
  if (missing.length) {
    console.error(`\n✖ Missing settings in server/.env: ${missing.join(", ")}\n  Copy server/.env.example to server/.env and fill it in.\n`);
    process.exit(1);
  }
  if (!env.adminPasswordHash) {
    console.warn("⚠ ADMIN_PASSWORD_HASH is empty — admin sign-in is disabled. Run: npm run hash-password");
  }
  if (!env.cloudinary.cloud_name) {
    console.warn("⚠ Cloudinary is not configured — image and PDF uploads are disabled.");
  }
}

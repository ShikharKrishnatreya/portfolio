import { z } from "zod";

const text = (max) => z.string().trim().max(max, `Keep this under ${max} characters`);
const url = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Links must start with http:// or https://");
const asset = z.object({ url: url.default(""), publicId: text(300).default("") });

export const profileSchema = z.object({
  name: text(80).min(1, "Name is required"),
  title: text(160).default(""),
  location: text(80).default(""),
  bio: text(600).default(""),
  email: z.union([z.literal(""), z.email("Enter a valid email")]).default(""),
  github: url.default(""),
  linkedin: url.default(""),
  photo: asset.optional(),
  resume: asset.optional(),
});

export const projectSchema = z.object({
  name: text(100).min(1, "Project name is required"),
  description: text(1000).default(""),
  status: z.enum(["done", "wip", "future"]).default("wip"),
  icon: text(30).default("code"),
  gradient: text(200).default(""),
  cover: asset.optional(),
  tech: z.array(text(40).min(1)).max(30).default([]),
  github: url.default(""),
  live: url.default(""),
  visible: z.boolean().default(true),
});

export const achievementSchema = z.object({
  title: text(120).min(1, "Title is required"),
  detail: text(200).default(""),
  date: text(40).default(""),
  gradient: text(200).default(""),
  photo: asset.optional(),
});

export const publicationSchema = z.object({
  title: text(300).min(1, "Title is required"),
  venue: text(150).default(""),
  summary: text(600).default(""),
  tag: text(12).default(""),
  link: url.default(""),
});

export const skillSchema = z.object({
  name: text(60).min(1, "Category name is required"),
  skills: z.array(text(40).min(1)).max(60).default([]),
});

export const messageSchema = z.object({
  name: text(80).min(1, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  subject: text(150).default(""),
  body: text(3000).min(5, "Your message is a bit short"),
  website: z.string().max(0).optional(), // honeypot: bots fill this, people never see it
});

export const loginSchema = z.object({
  password: z.string().min(1).max(200),
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code").optional(),
});

export const reorderSchema = z.object({ ids: z.array(z.string().regex(/^[a-f\d]{24}$/i)).max(500) });

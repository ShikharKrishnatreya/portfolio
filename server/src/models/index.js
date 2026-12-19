import mongoose from "mongoose";

const { Schema, model } = mongoose;

// An uploaded file on Cloudinary
const Asset = new Schema({ url: { type: String, default: "" }, publicId: { type: String, default: "" } }, { _id: false });

const opts = { timestamps: true, versionKey: false };

export const Profile = model(
  "Profile",
  new Schema(
    {
      key: { type: String, default: "main", unique: true },
      name: String,
      title: String,
      location: String,
      bio: String,
      email: String,
      github: String,
      linkedin: String,
      photo: { type: Asset, default: () => ({}) },
      resume: { type: Asset, default: () => ({}) },
    },
    opts
  )
);

export const Project = model(
  "Project",
  new Schema(
    {
      name: { type: String, required: true },
      description: { type: String, default: "" },
      status: { type: String, enum: ["done", "wip", "future"], default: "wip" },
      icon: { type: String, default: "code" },
      gradient: { type: String, default: "" },
      cover: { type: Asset, default: () => ({}) },
      tech: { type: [String], default: [] },
      github: { type: String, default: "" },
      live: { type: String, default: "" },
      visible: { type: Boolean, default: true },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

export const Achievement = model(
  "Achievement",
  new Schema(
    {
      title: { type: String, required: true },
      detail: { type: String, default: "" },
      date: { type: String, default: "" },
      gradient: { type: String, default: "" },
      photo: { type: Asset, default: () => ({}) },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

export const Publication = model(
  "Publication",
  new Schema(
    {
      title: { type: String, required: true },
      venue: { type: String, default: "" },
      summary: { type: String, default: "" },
      tag: { type: String, default: "" },
      link: { type: String, default: "" },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

export const SkillCategory = model(
  "SkillCategory",
  new Schema(
    {
      name: { type: String, required: true },
      skills: { type: [String], default: [] },
      order: { type: Number, default: 0 },
    },
    opts
  )
);

export const Message = model(
  "Message",
  new Schema(
    {
      name: { type: String, required: true },
      email: { type: String, required: true },
      subject: { type: String, default: "" },
      body: { type: String, required: true },
      read: { type: Boolean, default: false },
    },
    opts
  )
);

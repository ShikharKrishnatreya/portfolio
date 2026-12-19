import { create } from "zustand";
import { api } from "../api/client.js";
import { FALLBACK } from "../constants/index.js";

const withDefaults = (data) => ({
  profile: { ...FALLBACK.profile, ...(data?.profile || {}) },
  projects: data?.projects ?? FALLBACK.projects,
  achievements: data?.achievements ?? FALLBACK.achievements,
  publications: data?.publications ?? FALLBACK.publications,
  skills: data?.skills ?? FALLBACK.skills,
});

export const useContent = create((set, get) => ({
  ...FALLBACK,
  status: "loading", // loading | live | offline
  empty: false, // true when the API works but the database hasn't been seeded yet
  admin: false,
  twoFactor: false,
  messages: [],

  async load() {
    try {
      const data = await api.get("/content");
      // An empty database (before `npm run seed`) keeps showing the built-in content
      const empty = !data.profile && !data.projects?.length;
      set({ ...withDefaults(empty ? null : data), status: "live", empty });
    } catch {
      set({ status: "offline" });
    }
  },

  async checkAuth() {
    try {
      const me = await api.get("/auth/me");
      set({ admin: me.admin, twoFactor: me.twoFactor });
      if (me.admin) get().loadMessages();
    } catch {
      /* API offline */
    }
  },

  async login(password, code) {
    await api.post("/auth/login", { password, ...(code ? { code } : {}) });
    set({ admin: true });
    await Promise.all([get().load(), get().loadMessages()]);
  },

  async logout() {
    await api.post("/auth/logout").catch(() => {});
    set({ admin: false, messages: [] });
    await get().load();
  },

  async loadMessages() {
    try {
      set({ messages: await api.get("/messages") });
    } catch {
      /* not admin */
    }
  },

  // ---- admin edits: write to the API, then refresh what the desktop shows ----
  async saveProfile(profile) {
    const doc = await api.put("/profile", profile);
    set({ profile: { ...FALLBACK.profile, ...doc } });
  },

  async saveItem(resource, item) {
    const { _id, createdAt, updatedAt, order, ...body } = item;
    const isNew = !_id || !/^[a-f\d]{24}$/i.test(_id);
    const doc = isNew ? await api.post(`/${resource}`, body) : await api.put(`/${resource}/${_id}`, body);
    await get().load();
    return doc;
  },

  async deleteItem(resource, id) {
    await api.del(`/${resource}/${id}`);
    await get().load();
  },

  async reorder(resource, key, ids) {
    // update the screen immediately, then save
    const byId = Object.fromEntries(get()[key].map((x) => [x._id, x]));
    set({ [key]: ids.map((id) => byId[id]).filter(Boolean) });
    await api.put(`/${resource}/reorder`, { ids });
  },

  async markMessage(id, read) {
    await api.patch(`/messages/${id}`, { read });
    set({ messages: get().messages.map((m) => (m._id === id ? { ...m, read } : m)) });
  },

  async deleteMessage(id) {
    await api.del(`/messages/${id}`);
    set({ messages: get().messages.filter((m) => m._id !== id) });
  },
}));

/** Where the resume opens from: the uploaded PDF if there is one, else the bundled copy. */
export const resumeUrl = (profile) => profile?.resume?.url || "/resume.pdf";

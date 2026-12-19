import { create } from "zustand";
import { ACCENTS, WALLPAPERS } from "../constants/index.js";

const store = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode */
    }
  },
};

const seen = (() => {
  try {
    return sessionStorage.getItem("signedIn") === "1";
  } catch {
    return false;
  }
})();

let toastId = 0;

export const useSystem = create((set, get) => ({
  // lock → login → desktop (skipped on reloads within the same browser tab session)
  phase: seen ? "desktop" : "lock",
  flyout: null, // "start" | "qs" | null
  toasts: [],
  accent: store.get("accent") || ACCENTS[0],
  wallpaper: WALLPAPERS[store.get("wallpaper")] ? store.get("wallpaper") : "bloom",

  unlock: () => get().phase === "lock" && set({ phase: "login" }),
  signIn: () => {
    try {
      sessionStorage.setItem("signedIn", "1");
    } catch {
      /* ignore */
    }
    set({ phase: "desktop" });
  },
  lock: () => {
    try {
      sessionStorage.removeItem("signedIn");
    } catch {
      /* ignore */
    }
    set({ phase: "lock", flyout: null });
  },

  toggleFlyout: (name) => set((s) => ({ flyout: s.flyout === name ? null : name })),
  closeFlyout: () => set({ flyout: null }),

  toast: (title, text = "") => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts, { id, title, text }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 4200);
  },

  setAccent: (accent) => {
    store.set("accent", accent);
    set({ accent });
  },
  setWallpaper: (wallpaper) => {
    store.set("wallpaper", wallpaper);
    set({ wallpaper });
  },
}));

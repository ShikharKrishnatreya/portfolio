import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { WINDOWS } from "../windows/registry.js";

// One entry per app window. z decides which window is in front.
const initial = Object.fromEntries(
  Object.keys(WINDOWS).map((id) => [id, { isOpen: false, isMin: false, isMax: false, z: 0, data: null }])
);

export const useWindowStore = create(
  immer((set) => ({
    windows: initial,
    nextZ: 10,

    openWindow: (id, data = null) =>
      set((s) => {
        const w = s.windows[id];
        if (!w) return;
        w.isOpen = true;
        w.isMin = false;
        w.z = ++s.nextZ;
        if (data !== null) w.data = data;
      }),

    closeWindow: (id) =>
      set((s) => {
        Object.assign(s.windows[id], { isOpen: false, isMin: false, isMax: false, data: null });
      }),

    focusWindow: (id) =>
      set((s) => {
        if (s.windows[id].z !== s.nextZ) s.windows[id].z = ++s.nextZ;
      }),

    minimizeWindow: (id) =>
      set((s) => {
        s.windows[id].isMin = true;
      }),

    toggleMax: (id) =>
      set((s) => {
        s.windows[id].isMax = !s.windows[id].isMax;
      }),

    setMax: (id, v) =>
      set((s) => {
        s.windows[id].isMax = v;
      }),

    minimizeAll: () =>
      set((s) => {
        Object.values(s.windows).forEach((w) => w.isOpen && (w.isMin = true));
      }),
  }))
);

/** The id of the window that is open, not minimised, and in front. */
export const selectActive = (s) => {
  let best = null;
  for (const [id, w] of Object.entries(s.windows)) {
    if (w.isOpen && !w.isMin && (!best || w.z > s.windows[best].z)) best = id;
  }
  return best;
};

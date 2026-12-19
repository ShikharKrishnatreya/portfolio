import WindowWrapper from "../hoc/WindowWrapper.jsx";
import Explorer from "./Explorer.jsx";
import Edge from "./Edge.jsx";
import Terminal from "./Terminal.jsx";
import Photos from "./Photos.jsx";
import Mail from "./Mail.jsx";
import Resume from "./Resume.jsx";
import Settings from "./Settings.jsx";
import RecycleBin from "./RecycleBin.jsx";

// Each app wrapped as a draggable Windows 11 window. Keys must match windows/registry.js
export const APP_WINDOWS = [
  WindowWrapper(Explorer, "explorer"),
  WindowWrapper(Edge, "edge"),
  WindowWrapper(Terminal, "terminal"),
  WindowWrapper(Photos, "photos"),
  WindowWrapper(Mail, "mail"),
  WindowWrapper(Resume, "resume"),
  WindowWrapper(Settings, "settings"),
  WindowWrapper(RecycleBin, "bin"),
];

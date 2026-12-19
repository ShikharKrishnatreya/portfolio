// Every app window: its title, taskbar icon, default size and title-bar style.
// To add a new app: add it here, create the component in windows/, and export it from windows/index.jsx.
export const WINDOWS = {
  explorer: { title: "Projects", icon: "explorer", w: 900, h: 600, chrome: "tabs" },
  edge: { title: "Publications — Microsoft Edge", icon: "edge", w: 860, h: 580, chrome: "plain" },
  terminal: { title: "Windows PowerShell", icon: "terminal", w: 740, h: 460, chrome: "terminal" },
  photos: { title: "Photos — Achievements", icon: "photos", w: 800, h: 540, chrome: "plain" },
  mail: { title: "Mail — Contact", icon: "mail", w: 760, h: 540, chrome: "plain" },
  resume: { title: "Resume.pdf — Microsoft Edge", icon: "pdf", w: 820, h: 640, chrome: "plain" },
  settings: { title: "Settings", icon: "settings", w: 1120, h: 700, chrome: "plain" },
  bin: { title: "Recycle Bin", icon: "bin", w: 560, h: 380, chrome: "plain" },
};

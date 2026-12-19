import { useEffect, useRef } from "react";
import Wallpaper from "./components/Wallpaper.jsx";
import LockScreen from "./components/LockScreen.jsx";
import Welcome from "./components/Welcome.jsx";
import DesktopIcons from "./components/DesktopIcons.jsx";
import Taskbar from "./components/Taskbar.jsx";
import StartMenu from "./components/StartMenu.jsx";
import QuickSettings from "./components/QuickSettings.jsx";
import Toasts from "./components/Toasts.jsx";
import { APP_WINDOWS } from "./windows/index.jsx";
import { useSystem } from "./store/system.js";
import { useContent } from "./store/content.js";

export default function App() {
  const phase = useSystem((s) => s.phase);
  const accent = useSystem((s) => s.accent);
  const { closeFlyout, toast } = useSystem.getState();
  const welcomed = useRef(false);

  // Load live content + admin session once
  useEffect(() => {
    const { load, checkAuth } = useContent.getState();
    load();
    checkAuth();
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);

  useEffect(() => {
    if (phase === "desktop" && !welcomed.current) {
      welcomed.current = true;
      const t = setTimeout(() => toast("Welcome to Shikhar OS", "Open Projects from the taskbar — hover a project name for GitHub and live links."), 700);
      return () => clearTimeout(t);
    }
  }, [phase, toast]);

  return (
    <>
      <div className={`desktop${phase === "desktop" ? " in" : ""}`} onPointerDown={closeFlyout}>
        <Wallpaper />
        <Welcome />
        <DesktopIcons />
        <div className="windows">
          {APP_WINDOWS.map((W) => (
            <W key={W.displayName} />
          ))}
        </div>
        <StartMenu />
        <QuickSettings />
        <Taskbar />
        <Toasts />
      </div>
      <LockScreen />
    </>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Icon from "./Icon.jsx";
import { TASKBAR_APPS } from "../constants/index.js";
import { WINDOWS } from "../windows/registry.js";
import { useWindowStore, selectActive } from "../store/window.js";
import { useSystem } from "../store/system.js";
import { useContent, resumeUrl } from "../store/content.js";
import { useClock } from "../hooks/useClock.js";

function TaskbarButton({ app, label, icon, running, active, onClick }) {
  const ref = useRef(null);
  const wasRunning = useRef(running);

  // Launch bounce when an app opens
  useEffect(() => {
    if (running && !wasRunning.current) {
      gsap.fromTo(ref.current.querySelector(".ico"), { y: 0 }, { y: -7, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" });
    }
    wasRunning.current = running;
  }, [running]);

  const lift = (y) => gsap.to(ref.current.querySelector(".ico"), { y, duration: 0.22, ease: "back.out(3)" });

  return (
    <button
      ref={ref}
      className={`tb${running ? " run" : ""}${active ? " act" : ""}`}
      onClick={onClick}
      onMouseEnter={() => lift(-3)}
      onMouseLeave={() => lift(0)}
      aria-label={label}
      data-app={app}
    >
      <Icon name={icon} />
      <span className="tip">{label}</span>
    </button>
  );
}

export default function Taskbar() {
  const windows = useWindowStore((s) => s.windows);
  const active = useWindowStore(selectActive);
  const { openWindow, minimizeWindow, focusWindow, minimizeAll } = useWindowStore.getState();
  const flyout = useSystem((s) => s.flyout);
  const toggleFlyout = useSystem((s) => s.toggleFlyout);
  const profile = useContent((s) => s.profile);
  const now = useClock();

  // Pinned apps, plus any other open window (e.g. Settings) after them
  const apps = [...TASKBAR_APPS, ...Object.keys(windows).filter((id) => windows[id].isOpen && !TASKBAR_APPS.includes(id))];

  const click = (id) => {
    const w = windows[id];
    if (!w.isOpen || w.isMin) openWindow(id);
    else if (active === id) minimizeWindow(id);
    else focusWindow(id);
  };

  return (
    <footer className="taskbar" onPointerDown={(e) => e.stopPropagation()}>
      <a className="tb-widget" href={resumeUrl(profile)} onClick={(e) => (e.preventDefault(), openWindow("resume"))}>
        <Icon name="briefcase" />
        <span>
          <b>{profile.location?.split(",")[0] || "Resume"}</b>
          <small>View resume</small>
        </span>
      </a>

      <div className="tb-center">
        <button className={`tb${flyout === "start" ? " act" : ""}`} onClick={() => toggleFlyout("start")} aria-label="Start">
          <Icon name="start" />
          <span className="tip">Start</span>
        </button>
        <button className="tb" onClick={() => toggleFlyout("start")} aria-label="Search">
          <Icon name="search" />
          <span className="tip">Search</span>
        </button>
        {apps.map((id) => (
          <TaskbarButton
            key={id}
            app={id}
            icon={WINDOWS[id].icon}
            label={WINDOWS[id].title.split(" —")[0]}
            running={windows[id].isOpen}
            active={active === id}
            onClick={() => click(id)}
          />
        ))}
      </div>

      <div className="tray">
        <button className="tray-sys" onClick={() => toggleFlyout("qs")} aria-label="Quick settings">
          <Icon name="wifi" />
          <Icon name="volume" />
          <Icon name="battery" />
        </button>
        <div className="clock">
          <span>{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          <span>{now.toLocaleDateString("en-GB")}</span>
        </div>
        <button className="tray-bell" aria-label="Show desktop" onClick={minimizeAll}>
          <Icon name="bell" />
        </button>
      </div>
    </footer>
  );
}

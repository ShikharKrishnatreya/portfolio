import { useState } from "react";
import Icon from "./Icon.jsx";
import { DESKTOP_ICONS } from "../constants/index.js";
import { useWindowStore } from "../store/window.js";

export default function DesktopIcons() {
  const openWindow = useWindowStore((s) => s.openWindow);
  const [selected, setSelected] = useState(null);
  const touch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

  return (
    <nav className="desk-icons" aria-label="Desktop">
      {DESKTOP_ICONS.map((d) => (
        <button
          key={d.label}
          className={`desk-icon${selected === d.label ? " sel" : ""}`}
          onClick={() => (touch ? openWindow(d.app) : setSelected(d.label))}
          onDoubleClick={() => openWindow(d.app)}
          onKeyDown={(e) => e.key === "Enter" && openWindow(d.app)}
          onBlur={() => setSelected(null)}
        >
          <Icon name={d.icon} />
          <span>{d.label}</span>
        </button>
      ))}
    </nav>
  );
}

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Icon from "./Icon.jsx";
import Avatar from "./Avatar.jsx";
import { Cover } from "./ProjectCard.jsx";
import { START_PINS, STATUS } from "../constants/index.js";
import { WINDOWS } from "../windows/registry.js";
import { useSystem } from "../store/system.js";
import { useWindowStore } from "../store/window.js";
import { useContent } from "../store/content.js";

export default function StartMenu() {
  const open = useSystem((s) => s.flyout === "start");
  const { closeFlyout, lock } = useSystem.getState();
  const openWindow = useWindowStore((s) => s.openWindow);
  const { profile, projects } = useContent();
  const [q, setQ] = useState("");
  const ref = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (open) {
      gsap.fromTo(el, { y: 60, opacity: 0, display: "flex" }, { y: 0, opacity: 1, duration: 0.32, ease: "expo.out" });
      setTimeout(() => input.current?.focus(), 50);
    } else {
      gsap.to(el, { y: 60, opacity: 0, duration: 0.18, ease: "power2.in", onComplete: () => gsap.set(el, { display: "none" }) });
      setQ("");
    }
  }, [open]);

  const go = (pin) => {
    closeFlyout();
    if (pin.app) openWindow(pin.app);
    else if (pin.link) window.open(profile[pin.link], "_blank", "noopener");
  };

  const term = q.trim().toLowerCase();
  const pins = START_PINS.filter((p) => !term || p.label.toLowerCase().includes(term));
  const visible = projects.filter((p) => p.visible !== false);
  const recs = term
    ? visible.filter((p) => [p.name, ...(p.tech || [])].join(" ").toLowerCase().includes(term))
    : visible.slice(0, 6);

  return (
    <div className="start fly" ref={ref} style={{ display: "none" }} onPointerDown={(e) => e.stopPropagation()}>
      <div className="start-in">
        <label className="start-search">
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (pins[0] || recs[0])) pins[0] ? go(pins[0]) : go({ app: "explorer" });
              if (e.key === "Escape") closeFlyout();
            }}
            placeholder="Search for projects, skills and apps"
            aria-label="Search"
          />
        </label>

        {pins.length > 0 && (
          <>
            <div className="start-h">Pinned</div>
            <div className="pins">
              {pins.map((p) => (
                <button key={p.label} className="pin" onClick={() => go(p)}>
                  <Icon name={p.icon || WINDOWS[p.app].icon} />
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        <div className="start-h">{term ? "Projects" : "Recommended"}</div>
        <div className="recs">
          {recs.map((p) => (
            <button key={p._id} className="rec" onClick={() => go({ app: "explorer" })}>
              <Cover project={p} className="rec-cover" />
              <span>
                <b>{p.name}</b>
                <small>{p.status === "future" ? STATUS.future : (p.tech || []).slice(0, 2).join(" · ")}</small>
              </span>
            </button>
          ))}
          {recs.length === 0 && <p className="muted">No matches.</p>}
        </div>
      </div>
      <div className="start-foot">
        <button className="me" onClick={() => go({ app: "settings" })}>
          <Avatar size={34} />
          <span>{profile.name}</span>
        </button>
        <button className="pw" onClick={lock} aria-label="Lock">
          <Icon name="power" />
        </button>
      </div>
    </div>
  );
}

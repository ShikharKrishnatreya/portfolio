import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { useWindowStore, selectActive } from "../store/window.js";
import { WINDOWS } from "../windows/registry.js";
import Icon from "../components/Icon.jsx";

const TASKBAR = 48;
const isMobile = () => window.matchMedia("(max-width: 700px)").matches;

// Snap Layouts (hover the maximise button): each layout is a list of zones as fractions of the desktop
const LAYOUTS = [
  [{ x: 0, w: 0.5 }, { x: 0.5, w: 0.5 }],
  [{ x: 0, w: 0.66 }, { x: 0.66, w: 0.34 }],
  [{ x: 0, w: 1 / 3 }, { x: 1 / 3, w: 1 / 3 }, { x: 2 / 3, w: 1 / 3 }],
  [
    { x: 0, w: 0.5, y: 0, h: 0.5 },
    { x: 0.5, w: 0.5, y: 0, h: 0.5 },
    { x: 0, w: 0.5, y: 0.5, h: 0.5 },
    { x: 0.5, w: 0.5, y: 0.5, h: 0.5 },
  ],
];

/**
 * Turns any component into a Windows 11 app window (same idea as the WindowWrapper HOC in the
 * macOS tutorial): title bar, min / max / close, GSAP drag, open/close animations and Snap Layouts.
 */
export default function WindowWrapper(Component, id) {
  const cfg = WINDOWS[id];

  function Window() {
    const w = useWindowStore((s) => s.windows[id]);
    const active = useWindowStore((s) => selectActive(s) === id);
    const { focusWindow, closeWindow, minimizeWindow, toggleMax, setMax } = useWindowStore.getState();
    const ref = useRef(null);
    const drag = useRef(null);
    const saved = useRef({ x: 0, y: 0 });
    const [snapOpen, setSnapOpen] = useState(false);

    // Place the window when it opens (centred, slightly cascaded)
    useLayoutEffect(() => {
      if (!w.isOpen || !ref.current) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR;
      const width = Math.min(cfg.w, vw - 24);
      const height = Math.min(cfg.h, vh - 24);
      const off = (w.z % 5) * 28;
      Object.assign(ref.current.style, {
        width: `${width}px`,
        height: `${height}px`,
        left: `${Math.max(0, (vw - width) / 2 - 60 + off)}px`,
        top: `${Math.max(0, (vh - height) / 2 - 30 + off)}px`,
      });
      gsap.set(ref.current, { x: 0, y: 0 });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [w.isOpen]);

    // Open animation
    useGSAP(
      () => {
        if (!w.isOpen || w.isMin) return;
        gsap.fromTo(
          ref.current,
          { scale: 0.92, opacity: 0, yPercent: 4 },
          { scale: 1, opacity: 1, yPercent: 0, duration: 0.32, ease: "expo.out" }
        );
      },
      { dependencies: [w.isOpen, w.isMin] }
    );

    // Drag by the title bar (GSAP Draggable)
    useEffect(() => {
      if (!w.isOpen || !ref.current || isMobile()) return;
      const el = ref.current;
      const [d] = Draggable.create(el, {
        type: "x,y",
        trigger: el.querySelector("[data-drag]"),
        dragClickables: false,
        zIndexBoost: false,
        onPress: () => focusWindow(id),
        onDragEnd() {
          if (this.pointerY <= 2) return setMax(id, true); // drag to the top edge = maximise
          const r = el.getBoundingClientRect();
          const maxTop = window.innerHeight - TASKBAR - 40;
          let dy = 0;
          let dx = 0;
          if (r.top < 0) dy = -r.top;
          if (r.top > maxTop) dy = maxTop - r.top;
          if (r.right < 120) dx = 120 - r.right;
          if (r.left > window.innerWidth - 120) dx = window.innerWidth - 120 - r.left;
          if (dx || dy) gsap.to(el, { x: `+=${dx}`, y: `+=${dy}`, duration: 0.25, ease: "power2.out" });
        },
      });
      drag.current = d;
      return () => d.kill();
    }, [w.isOpen]);

    // Maximise / restore
    useEffect(() => {
      const el = ref.current;
      if (!el || !w.isOpen) return;
      if (w.isMax) {
        saved.current = { x: gsap.getProperty(el, "x"), y: gsap.getProperty(el, "y") };
        gsap.set(el, { x: 0, y: 0 });
        drag.current?.disable();
      } else {
        gsap.set(el, saved.current);
        drag.current?.enable();
      }
    }, [w.isMax, w.isOpen]);

    if (!w.isOpen) return null;

    const animateOut = (then) =>
      gsap.to(ref.current, { scale: 0.92, opacity: 0, yPercent: 6, duration: 0.18, ease: "power2.in", onComplete: then });

    const close = () => animateOut(() => closeWindow(id));
    const minimize = () => animateOut(() => minimizeWindow(id));

    const snap = (zone) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight - TASKBAR;
      setMax(id, false);
      saved.current = { x: 0, y: 0 };
      gsap.set(ref.current, { x: 0, y: 0 });
      Object.assign(ref.current.style, {
        left: `${zone.x * vw}px`,
        top: `${(zone.y || 0) * vh}px`,
        width: `${zone.w * vw}px`,
        height: `${(zone.h || 1) * vh}px`,
      });
      setSnapOpen(false);
    };

    const title = w.data?.title || cfg.title;

    return (
      <section
        ref={ref}
        className={`win${w.isMax ? " max" : ""}${active ? " active" : ""}`}
        style={{ zIndex: w.z, display: w.isMin ? "none" : undefined }}
        onPointerDown={() => focusWindow(id)}
        role="dialog"
        aria-label={title}
      >
        <header className={`cap cap--${cfg.chrome}`} data-drag onDoubleClick={(e) => !e.target.closest("button") && toggleMax(id)}>
          {cfg.chrome === "plain" ? (
            <div className="cap-title">
              <Icon name={cfg.icon} />
              <span>{title}</span>
            </div>
          ) : (
            <div className="cap-tabs">
              <div className={`cap-tab ${cfg.chrome === "terminal" ? "dark" : ""}`}>
                <Icon name={cfg.icon} />
                <span>{title}</span>
                <button className="tab-x" onClick={close} aria-label="Close tab">✕</button>
              </div>
              <span className="tab-add">＋</span>
            </div>
          )}
          <button className="cb" onClick={minimize} aria-label="Minimise">
            <svg viewBox="0 0 10 10"><path d="M0 5h10" stroke="currentColor" /></svg>
          </button>
          <div className="cb-wrap" onMouseEnter={() => setSnapOpen(true)} onMouseLeave={() => setSnapOpen(false)}>
            <button className="cb" onClick={() => toggleMax(id)} aria-label={w.isMax ? "Restore" : "Maximise"}>
              {w.isMax ? (
                <svg viewBox="0 0 10 10"><rect x=".5" y="2.5" width="7" height="7" rx="1.2" fill="none" stroke="currentColor" /><path d="M2.5 2.5V1.8A1.3 1.3 0 0 1 3.8.5h4.4a1.3 1.3 0 0 1 1.3 1.3v4.4a1.3 1.3 0 0 1-1.3 1.3H7.5" fill="none" stroke="currentColor" /></svg>
              ) : (
                <svg viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor" /></svg>
              )}
            </button>
            {snapOpen && !isMobile() && (
              <div className="snap">
                {LAYOUTS.map((zones, i) => (
                  <div key={i} className="snap-layout">
                    {zones.map((z, j) => (
                      <button
                        key={j}
                        aria-label="Snap window here"
                        style={{ left: `${z.x * 100}%`, top: `${(z.y || 0) * 100}%`, width: `${z.w * 100}%`, height: `${(z.h || 1) * 100}%` }}
                        onClick={() => snap(z)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button className="cb x" onClick={close} aria-label="Close">
            <svg viewBox="0 0 10 10"><path d="M0 0l10 10M10 0 0 10" stroke="currentColor" /></svg>
          </button>
        </header>
        <div className="win-body">
          <Component id={id} data={w.data} />
        </div>
      </section>
    );
  }

  Window.displayName = `Window(${id})`;
  return Window;
}

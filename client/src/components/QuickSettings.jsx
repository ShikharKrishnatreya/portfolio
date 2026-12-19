import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Icon from "./Icon.jsx";
import { useSystem } from "../store/system.js";
import { ACCENTS } from "../constants/index.js";

export default function QuickSettings() {
  const open = useSystem((s) => s.flyout === "qs");
  const { accent, setAccent } = useSystem();
  const ref = useRef(null);
  const [on, setOn] = useState({ wifi: true, bt: true, night: false, focus: false, plane: false, dark: true });
  const [bright, setBright] = useState(100);

  useEffect(() => {
    const el = ref.current;
    if (open) gsap.fromTo(el, { y: 40, opacity: 0, display: "block" }, { y: 0, opacity: 1, duration: 0.3, ease: "expo.out" });
    else gsap.to(el, { y: 40, opacity: 0, duration: 0.16, onComplete: () => gsap.set(el, { display: "none" }) });
  }, [open]);

  const tiles = [
    ["wifi", "Wi-Fi", "wifi"],
    ["bt", "Bluetooth", "bluetooth"],
    ["night", "Night light", "moon"],
    ["focus", "Focus", "focus"],
    ["plane", "Airplane", "plane"],
    ["dark", "Dark mode", "sun"],
  ];

  return (
    <div className="qs fly" ref={ref} style={{ display: "none" }} onPointerDown={(e) => e.stopPropagation()}>
      <div className="qs-grid">
        {tiles.map(([k, label, icon]) => (
          <button key={k} className={`q${on[k] ? " on" : ""}`} onClick={() => setOn((s) => ({ ...s, [k]: !s[k] }))}>
            <span>
              <Icon name={icon} />
            </span>
            {label}
          </button>
        ))}
      </div>
      <label className="qs-slider">
        <Icon name="sun" />
        <input type="range" min="30" max="100" value={bright} onChange={(e) => setBright(+e.target.value)} aria-label="Brightness" />
      </label>
      <div className="qs-acc">
        {ACCENTS.map((c) => (
          <button key={c} className={accent === c ? "on" : ""} style={{ background: c }} onClick={() => setAccent(c)} aria-label={`Accent ${c}`} />
        ))}
      </div>
      {(bright < 100 || on.night) && <style>{`.desktop{filter:brightness(${bright / 100})${on.night ? " sepia(.3)" : ""}}`}</style>}
    </div>
  );
}

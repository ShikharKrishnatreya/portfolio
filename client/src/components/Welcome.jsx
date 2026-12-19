import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useContent } from "../store/content.js";

// Font weight follows the mouse (Inter Variable supports 100–900), as in the macOS tutorial's hero
const MIN = 200;
const MAX = 900;
const RADIUS = 220;

function Letters({ text, className }) {
  return [...text].map((ch, i) => (
    <span key={i} className={className}>
      {ch === " " ? "\u00a0" : ch}
    </span>
  ));
}

export default function Welcome() {
  const profile = useContent((s) => s.profile);
  const ref = useRef(null);
  const first = profile.name.split(" ")[0];

  useGSAP(
    () => {
      const el = ref.current;
      const letters = el.querySelectorAll(".big-l");
      gsap.from(el.children, { opacity: 0, y: 24, stagger: 0.12, duration: 0.8, ease: "power3.out", delay: 0.15 });

      const move = (e) => {
        letters.forEach((l) => {
          const r = l.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const k = Math.max(0, 1 - d / RADIUS);
          gsap.to(l, { fontWeight: MIN + (MAX - MIN) * k, color: k > 0.4 ? "#ffffff" : "#dbeaff", duration: 0.25, ease: "power2.out" });
        });
      };
      const leave = () => gsap.to(letters, { fontWeight: MIN, color: "#dbeaff", duration: 0.4 });
      const title = el.querySelector(".welcome-big");
      title.addEventListener("pointermove", move);
      title.addEventListener("pointerleave", leave);
      return () => {
        title.removeEventListener("pointermove", move);
        title.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref, dependencies: [profile.name] }
  );

  return (
    <section className="welcome" ref={ref}>
      <p>Hey, I'm {first}! Welcome to my</p>
      <h1 className="welcome-big">
        <Letters text="portfolio." className="big-l" />
      </h1>
      <div className="welcome-pill">{profile.title}</div>
    </section>
  );
}

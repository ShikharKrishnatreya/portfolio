import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Wallpaper from "./Wallpaper.jsx";
import Avatar from "./Avatar.jsx";
import Icon from "./Icon.jsx";
import { useSystem } from "../store/system.js";
import { useContent } from "../store/content.js";
import { useClock } from "../hooks/useClock.js";

/** Lock screen → sign-in screen, like real Windows 11. Nothing from the desktop shows through. */
export default function LockScreen() {
  const phase = useSystem((s) => s.phase);
  const { unlock, signIn } = useSystem.getState();
  const profile = useContent((s) => s.profile);
  const now = useClock(5000);
  const lockRef = useRef(null);
  const loginRef = useRef(null);
  const btnRef = useRef(null);

  // Any key or click on the lock screen slides it up
  useEffect(() => {
    if (phase === "desktop") return;
    const onKey = (e) => {
      if (phase === "lock") slideUp();
      else if (phase === "login" && e.key === "Enter") enter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useGSAP(() => {
    if (phase === "login") {
      gsap.fromTo(loginRef.current.querySelectorAll(".login-item"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.4, ease: "power2.out" });
      btnRef.current?.focus();
    }
    if (phase === "lock" && lockRef.current) gsap.set(lockRef.current, { yPercent: 0 });
  }, [phase]);

  if (phase === "desktop") return null;

  const slideUp = () => {
    if (!lockRef.current || gsap.isTweening(lockRef.current)) return;
    gsap.to(lockRef.current, { yPercent: -100, duration: 0.55, ease: "power3.inOut", onComplete: unlock });
  };

  const enter = () => {
    gsap.to(loginRef.current, { opacity: 0, scale: 1.04, duration: 0.35, ease: "power2.in", onComplete: signIn });
  };

  return (
    <>
      <div className="login" ref={loginRef}>
        <Wallpaper className="blurred" />
        <div className="login-item">
          <Avatar size={180} />
        </div>
        <h2 className="login-item">{profile.name}</h2>
        <button ref={btnRef} className="login-item signin" onClick={enter}>
          Sign in
        </button>
        <p className="login-item login-sub">{profile.title}</p>
        <div className="lock-tray">
          <Icon name="wifi" />
          <Icon name="battery" />
        </div>
      </div>
      {phase === "lock" && (
        <div className="lock" ref={lockRef} onClick={slideUp}>
          <Wallpaper />
          <div className="lock-time">
            <div className="t">{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })}</div>
            <div className="d">{now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}</div>
          </div>
          <div className="lock-tray">
            <Icon name="wifi" />
            <Icon name="battery" />
          </div>
        </div>
      )}
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { useContent } from "../store/content.js";
import { useWindowStore } from "../store/window.js";
import { WINDOWS } from "./registry.js";
import { STATUS } from "../constants/index.js";

const PROMPT = "PS C:\\Users\\Shikhar>";

export default function Terminal() {
  const { profile, projects, skills } = useContent();
  const openWindow = useWindowStore((s) => s.openWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [hist, setHist] = useState([]);
  const [hi, setHi] = useState(0);
  const box = useRef(null);
  const field = useRef(null);

  const skillsOut = () => [
    { c: "c", t: `  Tech stack · ${skills.length} categories` },
    ...skills.map((s) => ({ row: [s.name, s.skills.join(", ")] })),
    { c: "ok", t: `  ✔ ${skills.reduce((n, s) => n + s.skills.length, 0)} skills loaded` },
  ];

  const commands = {
    help: () => [
      { c: "c", t: "Available commands" },
      ...[
        ["skills", "my tech stack"],
        ["projects", "list projects"],
        ["project <n>", "details and links for one project"],
        ["about", "who I am"],
        ["contact", "how to reach me"],
        ["open <app>", `open a window (${Object.keys(WINDOWS).join(", ")})`],
        ["github / linkedin", "open my profiles"],
        ["cls", "clear the screen"],
      ].map(([a, b]) => ({ row: [a, b] })),
    ],
    skills: skillsOut,
    about: () => [{ c: "ok", t: profile.name }, { t: profile.title }, { t: profile.bio }],
    whoami: () => [{ t: `portfolio\\${profile.name.split(" ")[0].toLowerCase()}` }],
    projects: () => [
      ...projects.filter((p) => p.visible !== false).map((p, i) => ({ row: [`[${i + 1}] ${p.name}`, STATUS[p.status]] })),
      { t: "Type  project 1  for details." },
    ],
    contact: () => [
      { row: ["Email", profile.email] },
      { row: ["GitHub", profile.github] },
      { row: ["LinkedIn", profile.linkedin] },
    ],
    github: () => (window.open(profile.github, "_blank", "noopener"), [{ t: "Opening GitHub…" }]),
    linkedin: () => (window.open(profile.linkedin, "_blank", "noopener"), [{ t: "Opening LinkedIn…" }]),
    date: () => [{ t: new Date().toString() }],
    sudo: () => [{ c: "y", t: "Nice try. Access is denied." }],
    exit: () => (closeWindow("terminal"), []),
  };

  const run = (raw) => {
    const [cmd = "", ...args] = raw.trim().split(/\s+/);
    const c = cmd.toLowerCase();
    if (c === "cls" || c === "clear") return setLines([]);
    let out;
    if (!c) out = [];
    else if (c === "open") {
      const app = (args[0] || "").toLowerCase();
      if (WINDOWS[app]) {
        openWindow(app);
        out = [{ t: `Opening ${app}…` }];
      } else out = [{ c: "err", t: `Unknown app '${app}'. Try: ${Object.keys(WINDOWS).join(", ")}` }];
    } else if (c === "project") {
      const p = projects.filter((x) => x.visible !== false)[Number(args[0]) - 1];
      out = p
        ? [{ c: "ok", t: p.name }, { t: p.description }, { row: ["Tech", (p.tech || []).join(", ")] }, { row: ["GitHub", p.github || "coming soon"] }, { row: ["Live", p.live || "coming soon"] }]
        : [{ c: "err", t: "Usage: project <number>  (see: projects)" }];
    } else if (commands[c]) out = commands[c]();
    else out = [{ c: "err", t: `${cmd} : The term '${cmd}' is not recognized. Type 'help' for a list of commands.` }];
    setLines((l) => [...l, { prompt: raw }, ...out, { t: "" }]);
  };

  // Greeting + run `skills` on open, like the tutorial's tech-stack terminal
  useEffect(() => {
    setLines([{ t: "Windows PowerShell — Shikhar OS" }, { t: "Type 'help' for commands." }, { t: "" }, { prompt: "skills" }, ...skillsOut(), { t: "" }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skills]);

  useEffect(() => {
    box.current.scrollTop = box.current.scrollHeight;
  }, [lines]);

  return (
    <div className="term" ref={box} onClick={() => field.current?.focus()}>
      {lines.map((l, i) =>
        l.prompt !== undefined ? (
          <div key={i}>
            <span className="ps">{PROMPT}</span> {l.prompt}
          </div>
        ) : l.row ? (
          <div key={i} className="row">
            <span className="ok">✔</span>
            <span className="y">{l.row[0]}</span>
            <span>{l.row[1]}</span>
          </div>
        ) : (
          <div key={i} className={l.c || ""}>
            {l.t || "\u00a0"}
          </div>
        )
      )}
      <div className="term-in">
        <span className="ps">{PROMPT}</span>
        <input
          ref={field}
          value={input}
          autoFocus
          spellCheck={false}
          aria-label="Terminal command"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              run(input);
              if (input.trim()) setHist((h) => [...h, input]);
              setHi(hist.length + 1);
              setInput("");
            } else if (e.key === "ArrowUp" && hi > 0) {
              setHi(hi - 1);
              setInput(hist[hi - 1]);
            } else if (e.key === "ArrowDown") {
              setHi(Math.min(hist.length, hi + 1));
              setInput(hist[hi + 1] || "");
            }
          }}
        />
      </div>
    </div>
  );
}

import { useState } from "react";
import Icon from "../components/Icon.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { useContent } from "../store/content.js";
import { useWindowStore } from "../store/window.js";

const FOLDERS = {
  projects: { label: "Projects", icon: "explorer", filter: (p) => p.status !== "future" },
  future: { label: "Future projects", icon: "folderFuture", filter: (p) => p.status === "future" },
};

export default function Explorer() {
  const projects = useContent((s) => s.projects);
  const openWindow = useWindowStore((s) => s.openWindow);
  const [folder, setFolder] = useState("projects");
  const [q, setQ] = useState("");

  const f = FOLDERS[folder];
  const term = q.trim().toLowerCase();
  const list = projects
    .filter((p) => p.visible !== false)
    .filter(f.filter)
    .filter((p) => !term || [p.name, p.description, ...(p.tech || [])].join(" ").toLowerCase().includes(term));

  return (
    <div className="explorer">
      <div className="ex-addr">
        <span className="nav-arrows">← → ↑</span>
        <div className="ex-path">
          <Icon name={f.icon} />› Shikhar › {f.label}
        </div>
        <input className="ex-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${f.label}`} aria-label="Search projects" />
      </div>
      <div className="ex-cmd">
        <span>＋ New</span>
        <i />
        <span>⇅ Sort</span>
        <span>☰ View</span>
        <span className="ex-cmd-r">Hover a project name for links</span>
      </div>
      <div className="ex-main">
        <nav className="ex-nav">
          {Object.entries(FOLDERS).map(([k, v]) => (
            <button key={k} className={folder === k ? "on" : ""} onClick={() => setFolder(k)}>
              <Icon name={v.icon} />
              {v.label}
            </button>
          ))}
          <hr />
          <button onClick={() => openWindow("photos")}>
            <Icon name="trophy" />
            Achievements
          </button>
          <button onClick={() => openWindow("edge")}>
            <Icon name="edge" />
            Publications
          </button>
          <button onClick={() => openWindow("resume")}>
            <Icon name="pdf" />
            Resume.pdf
          </button>
          <button onClick={() => openWindow("terminal")}>
            <Icon name="terminal" />
            Skills
          </button>
        </nav>
        <div className="ex-list">
          {list.map((p) => (
            <ProjectCard key={p._id} project={p} />
          ))}
          {list.length === 0 && <p className="muted ex-empty">{term ? "No projects match your search." : "This folder is empty."}</p>}
        </div>
      </div>
      <div className="statusbar">
        {list.length} item{list.length === 1 ? "" : "s"}
      </div>
    </div>
  );
}

import { useState } from "react";
import Icon from "./Icon.jsx";
import { STATUS } from "../constants/index.js";

export function Cover({ project, className = "cover" }) {
  const url = project.cover?.url;
  return (
    <div className={className} style={url ? { backgroundImage: `url("${url}")` } : { background: project.gradient || "#3b3b3b" }}>
      {!url && <Icon name={project.icon || "code"} />}
    </div>
  );
}

function LinkItem({ href, icon, label, n }) {
  if (!href) {
    return (
      <span className="menu-item disabled">
        <Icon name={icon} />
        {label}
        <em>Link coming soon</em>
      </span>
    );
  }
  return (
    <a className="menu-item" href={href} target="_blank" rel="noopener noreferrer">
      <Icon name={icon} />
      {label}
      <em>{n}</em>
    </a>
  );
}

/** A project in File Explorer. Hover (or tap) the name for 1) GitHub and 2) the hosted website. */
export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="pcard">
      <Cover project={project} />
      <div className="pcard-body">
        <div className="pcard-head">
          <span
            className={`pname${open ? " open" : ""}`}
            tabIndex={0}
            onClick={() => setOpen((v) => !v)}
            onMouseLeave={() => setOpen(false)}
            onKeyDown={(e) => e.key === "Enter" && setOpen((v) => !v)}
          >
            {project.name}
            <Icon name="chevron" className="chev" />
            <span className="menu" role="menu">
              <LinkItem href={project.github} icon="github" label="Open on GitHub" n="1" />
              <LinkItem href={project.live} icon="globe" label="Open hosted website" n="2" />
            </span>
          </span>
          <span className={`tag tag-${project.status}`}>{STATUS[project.status]}</span>
        </div>
        <p>{project.description}</p>
        <div className="chips">
          {project.tech?.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

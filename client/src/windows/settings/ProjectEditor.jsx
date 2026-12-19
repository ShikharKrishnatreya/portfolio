import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import ProjectCard, { Cover } from "../../components/ProjectCard.jsx";
import { Field, Toggle, UploadButton } from "./ui.jsx";
import { useContent } from "../../store/content.js";
import { useSystem } from "../../store/system.js";
import { GRADIENTS, PROJECT_ICONS, STATUS } from "../../constants/index.js";

export default function ProjectEditor({ initial, onDone }) {
  const saveItem = useContent((s) => s.saveItem);
  const toast = useSystem((s) => s.toast);
  const [p, setP] = useState(() => ({ cover: { url: "", publicId: "" }, tech: [], ...initial }));
  const [tech, setTech] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const isNew = !initial._id;
  const set = (k) => (e) => setP({ ...p, [k]: e.target.value });

  const addTech = () => {
    const t = tech.trim();
    if (t && !p.tech.includes(t)) setP({ ...p, tech: [...p.tech, t] });
    setTech("");
  };

  const save = async () => {
    setBusy(true);
    setErr("");
    try {
      await saveItem("projects", { ...p, tech: tech.trim() ? [...p.tech, tech.trim()] : p.tech });
      toast(isNew ? "Project added" : "Project saved");
      onDone();
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  };

  return (
    <>
      <div className="crumb">
        <button onClick={onDone}>Projects</button>
        <span>›</span>
        {isNew ? "New project" : initial.name}
      </div>

      <div className="etop">
        <div className="cvbig-wrap">
          <Cover project={p} className="cvbig" />
          <div className="cvb">
            <UploadButton label={p.cover?.url ? "Change cover" : "Upload cover image"} onUploaded={(a) => setP((x) => ({ ...x, cover: a }))} />
            {p.cover?.url && (
              <button className="btnS" onClick={() => setP({ ...p, cover: { url: "", publicId: "" } })}>
                Remove
              </button>
            )}
          </div>
        </div>
        <div>
          <div className="sec first">
            Live preview <small>· hover the name to test links</small>
          </div>
          <ProjectCard project={{ ...p, name: p.name || "Untitled project" }} />
        </div>
      </div>

      <div className="card form">
        <Field label="Project name">
          <input value={p.name} onChange={set("name")} placeholder="e.g. Drone Path Planner" autoFocus={isNew} />
        </Field>
        <Field label="Description">
          <textarea rows={3} value={p.description} onChange={set("description")} />
        </Field>
        <Field label="Status">
          <select value={p.status} onChange={set("status")}>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
                {k === "future" ? " (shows in Future projects)" : ""}
              </option>
            ))}
          </select>
        </Field>
        <div className="fr">
          <span>Tech stack</span>
          <div className="tchips">
            {p.tech.map((t) => (
              <span key={t} className="chip">
                {t}
                <button onClick={() => setP({ ...p, tech: p.tech.filter((x) => x !== t) })} aria-label={`Remove ${t}`}>
                  ✕
                </button>
              </span>
            ))}
            <input value={tech} onChange={(e) => setTech(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())} onBlur={addTech} placeholder="Add, press Enter" />
          </div>
        </div>
        <Field label="GitHub URL">
          <input value={p.github} onChange={set("github")} placeholder="https://github.com/…" />
        </Field>
        <Field label="Hosted website URL">
          <input value={p.live} onChange={set("live")} placeholder="https://…" />
        </Field>
        <div className="fr">
          <span>
            Icon & colour<small>Used when there's no cover image</small>
          </span>
          <div className="pick">
            {PROJECT_ICONS.map((ic) => (
              <button key={ic} className={`pick-ic${p.icon === ic ? " on" : ""}`} style={{ background: p.gradient }} onClick={() => setP({ ...p, icon: ic })} aria-label={ic}>
                <Icon name={ic} />
              </button>
            ))}
            <span className="pick-sep" />
            {GRADIENTS.map((g) => (
              <button key={g} className={`pick-g${p.gradient === g ? " on" : ""}`} style={{ background: g }} onClick={() => setP({ ...p, gradient: g })} aria-label="Colour" />
            ))}
          </div>
        </div>
        <div className="fr">
          <span>Show on portfolio</span>
          <Toggle label="Show on portfolio" on={p.visible !== false} onChange={(v) => setP({ ...p, visible: v })} />
        </div>
        {err && <p className="err-text">{err}</p>}
      </div>

      <div className="savebar">
        <button className="btnS" onClick={onDone}>
          Cancel
        </button>
        <button className="btnA" onClick={save} disabled={busy}>
          {busy ? "Saving…" : isNew ? "Add project" : "Save project"}
        </button>
      </div>
    </>
  );
}

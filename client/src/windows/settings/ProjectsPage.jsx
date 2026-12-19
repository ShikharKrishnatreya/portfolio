import { useState } from "react";
import { Cover } from "../../components/ProjectCard.jsx";
import ProjectEditor from "./ProjectEditor.jsx";
import { ConfirmDelete, IconBtn, OrderButtons, Toggle, move, useAction } from "./ui.jsx";
import { useContent } from "../../store/content.js";
import { GRADIENTS, STATUS } from "../../constants/index.js";

export default function ProjectsPage() {
  const { projects, saveItem, deleteItem, reorder } = useContent();
  const act = useAction();
  const [editing, setEditing] = useState(null);
  const [del, setDel] = useState(null);

  if (editing) return <ProjectEditor initial={editing} onDone={() => setEditing(null)} />;

  const newProject = () =>
    setEditing({ name: "", description: "", status: "wip", icon: "code", gradient: GRADIENTS[projects.length % GRADIENTS.length], cover: { url: "", publicId: "" }, tech: [], github: "", live: "", visible: true });

  return (
    <>
      <div className="ph1">
        <h1>Projects</h1>
        <button className="btnA" onClick={newProject}>
          ＋ Add project
        </button>
      </div>
      <p className="hint">Use the arrows to reorder. Hidden projects stay saved but don't appear on your portfolio.</p>
      {projects.map((p, i) => (
        <div key={p._id} className={`card prow${p.visible === false ? " off" : ""}`}>
          <OrderButtons index={i} length={projects.length} onMove={(a, b) => act(() => reorder("projects", "projects", move(projects, a, b).map((x) => x._id)))} />
          <Cover project={p} className="cvs" />
          <div className="pm">
            <b>{p.name}</b>
            <small>
              {STATUS[p.status]} · {p.tech?.length || 0} tech · <span className={p.github ? "ok" : "no"}>GitHub {p.github ? "✓" : "—"}</span> ·{" "}
              <span className={p.live ? "ok" : "no"}>Live {p.live ? "✓" : "—"}</span>
            </small>
          </div>
          <span className="vl">{p.visible === false ? "Hidden" : "Visible"}</span>
          <Toggle label="Show on portfolio" on={p.visible !== false} onChange={(v) => act(() => saveItem("projects", { ...p, visible: v }), v ? "Project shown" : "Project hidden")} />
          <button className="btnS" onClick={() => setEditing(p)}>
            Edit
          </button>
          <IconBtn name="trash" label="Delete" onClick={() => setDel(p)} />
        </div>
      ))}
      {projects.length === 0 && <p className="muted">No projects yet — add your first one.</p>}
      {del && <ConfirmDelete name={del.name} onClose={() => setDel(null)} onConfirm={() => act(() => deleteItem("projects", del._id), "Project deleted")} />}
    </>
  );
}

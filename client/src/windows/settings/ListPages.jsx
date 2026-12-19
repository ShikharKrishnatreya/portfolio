import { useState } from "react";
import { ConfirmDelete, FormDialog, IconBtn, OrderButtons, UploadButton, move, useAction } from "./ui.jsx";
import { useContent } from "../../store/content.js";
import { GRADIENTS } from "../../constants/index.js";

/* ---------------- Achievements (shown in Photos) ---------------- */
export function AchievementsPage() {
  const { achievements, saveItem, deleteItem, reorder } = useContent();
  const act = useAction();
  const [form, setForm] = useState(null);
  const [del, setDel] = useState(null);
  const fields = [
    { key: "title", label: "Title", placeholder: "e.g. Smart India Hackathon 2026" },
    { key: "detail", label: "Award · Organiser", placeholder: "e.g. Winner · Ministry of Education" },
    { key: "date", label: "Date", placeholder: "e.g. Aug 2026" },
  ];
  const bg = (a) => (a.photo?.url ? { backgroundImage: `url("${a.photo.url}")` } : { background: a.gradient });

  return (
    <>
      <div className="ph1">
        <h1>Achievements</h1>
        <button className="btnA" onClick={() => setForm({ title: "", detail: "", date: "", gradient: GRADIENTS[achievements.length % GRADIENTS.length] })}>
          ＋ Add achievement
        </button>
      </div>
      <p className="hint">These appear in the Photos app. Add a photo from the event to replace the colour tile.</p>
      {achievements.map((a, i) => (
        <div key={a._id} className="card prow">
          <OrderButtons index={i} length={achievements.length} onMove={(x, y) => act(() => reorder("achievements", "achievements", move(achievements, x, y).map((o) => o._id)))} />
          <div className="cvs" style={bg(a)} />
          <div className="pm">
            <b>{a.title}</b>
            <small>
              {a.detail}
              {a.date ? ` · ${a.date}` : ""}
            </small>
          </div>
          <UploadButton className="btnS" label={a.photo?.url ? "Change photo" : "Add photo"} onUploaded={(ph) => act(() => saveItem("achievements", { ...a, photo: ph }), "Photo updated")} />
          <button className="btnS" onClick={() => setForm(a)}>
            Edit
          </button>
          <IconBtn name="trash" label="Delete" onClick={() => setDel(a)} />
        </div>
      ))}
      {form && (
        <FormDialog title={form._id ? "Edit achievement" : "Add achievement"} fields={fields} initial={form} onClose={() => setForm(null)} onSave={(v) => saveItem("achievements", v)}>
          {(v, setV) => (
            <div className="pick">
              {GRADIENTS.map((g) => (
                <button type="button" key={g} className={`pick-g${v.gradient === g ? " on" : ""}`} style={{ background: g }} onClick={() => setV({ ...v, gradient: g })} aria-label="Tile colour" />
              ))}
            </div>
          )}
        </FormDialog>
      )}
      {del && <ConfirmDelete name={del.title} onClose={() => setDel(null)} onConfirm={() => act(() => deleteItem("achievements", del._id), "Deleted")} />}
    </>
  );
}

/* ---------------- Publications (shown in Edge) ---------------- */
export function PublicationsPage() {
  const { publications, saveItem, deleteItem, reorder } = useContent();
  const act = useAction();
  const [form, setForm] = useState(null);
  const [del, setDel] = useState(null);
  const fields = [
    { key: "title", label: "Title" },
    { key: "venue", label: "Venue · Year", placeholder: "e.g. IEEE ICCCNT · 2026" },
    { key: "summary", label: "Summary", type: "textarea" },
    { key: "tag", label: "Short tag", placeholder: "e.g. IEEE (max 12 characters)" },
    { key: "link", label: "Paper link", placeholder: "https://doi.org/…" },
  ];
  return (
    <>
      <div className="ph1">
        <h1>Publications</h1>
        <button className="btnA" onClick={() => setForm({ title: "", venue: "", summary: "", tag: "", link: "" })}>
          ＋ Add publication
        </button>
      </div>
      <p className="hint">Shown in the Edge window.</p>
      {publications.map((p, i) => (
        <div key={p._id} className="card prow">
          <OrderButtons index={i} length={publications.length} onMove={(x, y) => act(() => reorder("publications", "publications", move(publications, x, y).map((o) => o._id)))} />
          <div className="cvs pt">{p.tag || "Paper"}</div>
          <div className="pm">
            <b>{p.title}</b>
            <small>
              {p.venue}
              {p.link ? " · link ✓" : ""}
            </small>
          </div>
          <button className="btnS" onClick={() => setForm(p)}>
            Edit
          </button>
          <IconBtn name="trash" label="Delete" onClick={() => setDel(p)} />
        </div>
      ))}
      {form && <FormDialog title={form._id ? "Edit publication" : "Add publication"} fields={fields} initial={form} onClose={() => setForm(null)} onSave={(v) => saveItem("publications", v)} />}
      {del && <ConfirmDelete name={del.title} onClose={() => setDel(null)} onConfirm={() => act(() => deleteItem("publications", del._id), "Deleted")} />}
    </>
  );
}

/* ---------------- Skills (shown in Terminal) ---------------- */
export function SkillsPage() {
  const { skills, saveItem, deleteItem, reorder } = useContent();
  const act = useAction();
  const [form, setForm] = useState(null);
  const [del, setDel] = useState(null);
  const [draft, setDraft] = useState({});

  const add = (cat) => {
    const s = (draft[cat._id] || "").trim();
    if (!s) return;
    setDraft({ ...draft, [cat._id]: "" });
    if (!cat.skills.includes(s)) act(() => saveItem("skills", { ...cat, skills: [...cat.skills, s] }));
  };

  return (
    <>
      <div className="ph1">
        <h1>Skills</h1>
        <button className="btnA" onClick={() => setForm({ name: "", skills: [] })}>
          ＋ Add category
        </button>
      </div>
      <p className="hint">Shown in Terminal when visitors run skills.</p>
      {skills.map((c, i) => (
        <div key={c._id} className="card">
          <div className="skh">
            <OrderButtons index={i} length={skills.length} onMove={(x, y) => act(() => reorder("skills", "skills", move(skills, x, y).map((o) => o._id)))} />
            <b>{c.name}</b>
            <button className="btnS sm" onClick={() => setForm(c)}>
              Rename
            </button>
            <IconBtn name="trash" label="Delete category" onClick={() => setDel(c)} />
          </div>
          <div className="tchips">
            {c.skills.map((s) => (
              <span key={s} className="chip">
                {s}
                <button onClick={() => act(() => saveItem("skills", { ...c, skills: c.skills.filter((x) => x !== s) }))} aria-label={`Remove ${s}`}>
                  ✕
                </button>
              </span>
            ))}
            <input value={draft[c._id] || ""} onChange={(e) => setDraft({ ...draft, [c._id]: e.target.value })} onKeyDown={(e) => e.key === "Enter" && add(c)} placeholder="Add skill, press Enter" />
          </div>
        </div>
      ))}
      {form && <FormDialog title={form._id ? "Rename category" : "Add skill category"} fields={[{ key: "name", label: "Category name" }]} initial={form} onClose={() => setForm(null)} onSave={(v) => saveItem("skills", v)} />}
      {del && <ConfirmDelete name={del.name} onClose={() => setDel(null)} onConfirm={() => act(() => deleteItem("skills", del._id), "Deleted")} />}
    </>
  );
}

/* ---------------- Messages (from the Mail window) ---------------- */
export function MessagesPage() {
  const { messages, markMessage, deleteMessage, loadMessages } = useContent();
  const act = useAction();
  const [openId, setOpenId] = useState(null);
  const [del, setDel] = useState(null);
  const when = (d) => new Date(d).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <div className="ph1">
        <h1>Messages</h1>
        <button className="btnS" onClick={loadMessages}>
          ⟳ Refresh
        </button>
      </div>
      <p className="hint">Sent from the Mail window on your portfolio.</p>
      {messages.map((m) => (
        <div key={m._id} className={`card msg${m.read ? "" : " un"}`}>
          <button
            className="msg-head"
            onClick={() => {
              setOpenId(openId === m._id ? null : m._id);
              if (!m.read) act(() => markMessage(m._id, true));
            }}
          >
            <span className="mav">{m.name[0]?.toUpperCase()}</span>
            <span className="pm">
              <b>
                {m.name} <small className="inline">&lt;{m.email}&gt;</small>
              </b>
              <span className="ms2">{m.subject || "(no subject)"}</span>
              {openId !== m._id && <small>{m.body.slice(0, 110)}</small>}
            </span>
            <small className="md">{when(m.createdAt)}</small>
          </button>
          {openId === m._id && (
            <div className="msg-body">
              <p>{m.body}</p>
              <div className="bt">
                <a className="btnA" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || "Your message"))}`}>
                  Reply
                </a>
                <button className="btnS" onClick={() => act(() => markMessage(m._id, false))}>
                  Mark unread
                </button>
                <button className="btnS" onClick={() => setDel(m)}>
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
      {messages.length === 0 && (
        <div className="card">
          <small>No messages yet.</small>
        </div>
      )}
      {del && <ConfirmDelete name={`message from ${del.name}`} onClose={() => setDel(null)} onConfirm={() => act(() => deleteMessage(del._id), "Message deleted")} />}
    </>
  );
}

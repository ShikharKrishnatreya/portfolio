import { useState } from "react";
import { useContent } from "../store/content.js";

export default function Photos() {
  const achievements = useContent((s) => s.achievements);
  const [view, setView] = useState(null);
  const bg = (a) => (a.photo?.url ? { backgroundImage: `url("${a.photo.url}")` } : { background: a.gradient || "#3b3b3b" });

  return (
    <div className="photos">
      <div className="ph-grid">
        {achievements.map((a, i) => (
          <button key={a._id} className="ph" style={bg(a)} onClick={() => setView(i)}>
            <b>{a.title}</b>
            <span>
              {a.detail}
              {a.date ? ` · ${a.date}` : ""}
            </span>
          </button>
        ))}
      </div>
      {achievements.length === 0 && <p className="muted" style={{ padding: 20 }}>No achievements yet.</p>}
      {view !== null && achievements[view] && (
        <div className="ph-view" onClick={() => setView(null)}>
          <div className="ph-big" style={bg(achievements[view])} />
          <div className="ph-cap">
            <b>{achievements[view].title}</b>
            <span>{achievements[view].detail}</span>
          </div>
          <span className="muted">Click anywhere to close</span>
        </div>
      )}
    </div>
  );
}

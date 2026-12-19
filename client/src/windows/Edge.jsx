import { useContent } from "../store/content.js";

export function EdgeBar({ url }) {
  return (
    <div className="edge-bar">
      <span className="nav-arrows">← → ⟳</span>
      <div className="edge-url">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor">
          <rect x="2" y="5" width="8" height="6" rx="1" />
          <path d="M4 5V3.5a2 2 0 0 1 4 0V5" />
        </svg>
        {url}
      </div>
    </div>
  );
}

export default function Edge() {
  const publications = useContent((s) => s.publications);
  return (
    <div className="edge">
      <EdgeBar url={`${location.host}/research`} />
      <div className="page">
        <h2>Research & Publications</h2>
        <p className="lede">Conference papers on multimodal AI and neuro-symbolic reasoning.</p>
        {publications.map((p, i) => (
          <article key={p._id} className="post">
            <div className={`post-tag t${i % 4}`}>{p.tag || "Paper"}</div>
            <div>
              <small>{p.venue}</small>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  <b>{p.title}</b>
                </a>
              ) : (
                <b>{p.title}</b>
              )}
              <p>{p.summary}</p>
            </div>
          </article>
        ))}
        {publications.length === 0 && <p className="lede">No publications yet.</p>}
      </div>
    </div>
  );
}

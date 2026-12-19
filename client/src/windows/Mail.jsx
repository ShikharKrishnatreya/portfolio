import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { api } from "../api/client.js";
import { useContent } from "../store/content.js";

const empty = { name: "", email: "", subject: "", body: "", website: "" };

export default function Mail() {
  const profile = useContent((s) => s.profile);
  const [f, setF] = useState(empty);
  const [state, setState] = useState({ status: "idle", error: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    setState({ status: "sending", error: "" });
    try {
      await api.post("/messages", f);
      setState({ status: "sent", error: "" });
      setF(empty);
    } catch (err) {
      setState({ status: "idle", error: err.status ? err.message : `Couldn't reach the server. Email me directly at ${profile.email}.` });
    }
  };

  return (
    <div className="mail">
      <aside className="mail-side">
        <div className="mail-new">＋ New mail</div>
        <div className="on">Drafts</div>
        <div>Sent</div>
        <div>Inbox</div>
      </aside>
      {state.status === "sent" ? (
        <div className="mail-main mail-done">
          <b>Message sent ✓</b>
          <p>Thanks for reaching out — I'll reply to your email soon.</p>
          <button className="btnS" onClick={() => setState({ status: "idle", error: "" })}>
            Write another
          </button>
        </div>
      ) : (
        <form className="mail-main" onSubmit={send}>
          <div className="fld">
            <b>To</b>
            {profile.email}
          </div>
          <label className="fld">
            <b>Name</b>
            <input value={f.name} onChange={set("name")} required maxLength={80} placeholder="Your name" />
          </label>
          <label className="fld">
            <b>From</b>
            <input type="email" value={f.email} onChange={set("email")} required placeholder="your@email.com" />
          </label>
          <label className="fld">
            <b>Subject</b>
            <input value={f.subject} onChange={set("subject")} maxLength={150} placeholder="Let's work together" />
          </label>
          {/* Honeypot — hidden from people, bots fill it in */}
          <input className="hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} aria-hidden="true" />
          <textarea value={f.body} onChange={set("body")} required minLength={5} maxLength={3000} placeholder="Write your message…" aria-label="Message" />
          {state.error && <p className="err-text">{state.error}</p>}
          <div className="mail-actions">
            <button className="btnA" disabled={state.status === "sending"}>
              {state.status === "sending" ? "Sending…" : "Send ➤"}
            </button>
            <a className="btnS" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" /> GitHub
            </a>
            <a className="btnS" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
          </div>
        </form>
      )}
    </div>
  );
}

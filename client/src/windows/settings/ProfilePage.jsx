import { useState } from "react";
import Avatar from "../../components/Avatar.jsx";
import Icon from "../../components/Icon.jsx";
import { Field, UploadButton, useAction } from "./ui.jsx";
import { useContent, resumeUrl } from "../../store/content.js";

const FIELDS = ["name", "title", "location", "bio", "email", "github", "linkedin"];

export default function ProfilePage() {
  const { profile, saveProfile } = useContent();
  const act = useAction();
  const [f, setF] = useState(() => Object.fromEntries(FIELDS.map((k) => [k, profile[k] || ""])));
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const base = { ...Object.fromEntries(FIELDS.map((k) => [k, profile[k] || ""])), photo: profile.photo, resume: profile.resume };
  const clean = (a) => ({ url: a?.url || "", publicId: a?.publicId || "" });

  const save = async () => {
    setBusy(true);
    await act(() => saveProfile({ ...base, ...f, photo: clean(profile.photo), resume: clean(profile.resume) }), "Profile saved");
    setBusy(false);
  };
  const saveAsset = (key, asset, msg) => act(() => saveProfile({ ...base, photo: clean(profile.photo), resume: clean(profile.resume), [key]: clean(asset) }), msg);

  return (
    <>
      <h1>Profile</h1>
      <div className="card ph2">
        <Avatar size={96} />
        <div style={{ flex: 1 }}>
          <b className="big-name">{profile.name}</b>
          <small>{profile.title}</small>
          <div className="bt">
            <UploadButton label="Change photo" onUploaded={(a) => saveAsset("photo", a, "Photo updated")} />
            {profile.photo?.url && (
              <button className="btnS" onClick={() => saveAsset("photo", null, "Photo removed")}>
                Remove photo
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="sec">About you</div>
      <div className="card form">
        <Field label="Name"><input value={f.name} onChange={set("name")} /></Field>
        <Field label="Headline"><input value={f.title} onChange={set("title")} /></Field>
        <Field label="Location"><input value={f.location} onChange={set("location")} /></Field>
        <Field label="Bio"><textarea rows={3} value={f.bio} onChange={set("bio")} /></Field>
      </div>

      <div className="sec">Links</div>
      <div className="card form">
        <Field label="Email"><input type="email" value={f.email} onChange={set("email")} /></Field>
        <Field label="GitHub"><input value={f.github} onChange={set("github")} placeholder="https://github.com/…" /></Field>
        <Field label="LinkedIn"><input value={f.linkedin} onChange={set("linkedin")} placeholder="https://linkedin.com/in/…" /></Field>
      </div>

      <div className="sec">Resume</div>
      <div className="card rowc">
        <Icon name="pdf" />
        <div style={{ flex: 1 }}>
          <b>{profile.resume?.url ? "Uploaded resume" : "Built-in resume (client/public/resume.pdf)"}</b>
          <small>
            <a href={resumeUrl(profile)} target="_blank" rel="noopener noreferrer">
              Open current PDF
            </a>
          </small>
        </div>
        <UploadButton className="btnS" label="Replace PDF" accept="application/pdf" onUploaded={(a) => saveAsset("resume", a, "Resume replaced")} />
        {profile.resume?.url && (
          <button className="btnS" onClick={() => saveAsset("resume", null, "Using the built-in resume")}>
            Use built-in
          </button>
        )}
      </div>

      <div className="savebar">
        <button className="btnA" onClick={save} disabled={busy}>
          {busy ? "Saving…" : "Save changes"}
        </button>
      </div>
    </>
  );
}

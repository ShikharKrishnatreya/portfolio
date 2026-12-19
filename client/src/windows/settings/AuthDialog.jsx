import { useState } from "react";
import Avatar from "../../components/Avatar.jsx";
import { Dialog } from "./ui.jsx";
import { useContent } from "../../store/content.js";

export default function AuthDialog({ onDone, onClose }) {
  const { profile, twoFactor, login } = useContent();
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [needCode, setNeedCode] = useState(twoFactor);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e?.preventDefault();
    if (!password) return;
    setBusy(true);
    setErr("");
    try {
      await login(password, needCode ? code : undefined);
      onDone();
    } catch (ex) {
      if (ex.data?.needCode) setNeedCode(true);
      setErr(ex.status ? ex.message : "Can't reach the server. Is the API running?");
      setBusy(false);
    }
  };

  return (
    <Dialog
      title="Windows Security"
      heading="Sign in as administrator"
      onClose={onClose}
      actions={
        <>
          <button className="btnA" onClick={submit} disabled={busy}>
            {busy ? "Checking…" : "OK"}
          </button>
          <button className="btnS" onClick={onClose}>
            Cancel
          </button>
        </>
      }
    >
      <p>Only {profile.name.split(" ")[0]} can edit this portfolio.</p>
      <div className="dme">
        <Avatar size={36} />
        <span>{profile.name}</span>
      </div>
      <form className="form stacked" onSubmit={submit}>
        <input type="password" autoFocus autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} aria-label="Password" />
        {needCode && (
          <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code from your authenticator app" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-label="Two-factor code" />
        )}
        {err && <p className="err-text">{err}</p>}
        <button hidden />
      </form>
    </Dialog>
  );
}

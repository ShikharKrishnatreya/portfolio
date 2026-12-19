import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import { api } from "../../api/client.js";
import { useSystem } from "../../store/system.js";

export function Field({ label, children, hint }) {
  return (
    <label className="fr">
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
      {children}
    </label>
  );
}

export function Toggle({ on, onChange, label }) {
  return (
    <button type="button" className={`tgl${on ? " on" : ""}`} aria-pressed={on} aria-label={label} onClick={() => onChange(!on)}>
      <i />
    </button>
  );
}

/** Picks a file, uploads it to Cloudinary through the API, then calls onUploaded({ url, publicId }). */
export function UploadButton({ label, accept = "image/png,image/jpeg,image/webp,image/gif", onUploaded, className = "btnA" }) {
  const [busy, setBusy] = useState(false);
  const toast = useSystem((s) => s.toast);
  return (
    <label className={`${className}${busy ? " busy" : ""}`}>
      {busy ? "Uploading…" : label}
      <input
        type="file"
        accept={accept}
        hidden
        disabled={busy}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file) return;
          setBusy(true);
          try {
            await onUploaded(await api.upload(file));
          } catch (err) {
            toast("Upload failed", err.message);
          } finally {
            setBusy(false);
          }
        }}
      />
    </label>
  );
}

export function Dialog({ title, heading, children, actions, onClose }) {
  return (
    <div className="dlg" onPointerDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="dbox" role="dialog" aria-label={heading || title}>
        <div className="dt">{title}</div>
        <div className="dc">
          {heading && <b className="dh">{heading}</b>}
          {children}
        </div>
        <div className="df">{actions}</div>
      </div>
    </div>
  );
}

export function ConfirmDelete({ name, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  return (
    <Dialog
      title="Delete"
      heading={`Delete “${name}”?`}
      onClose={onClose}
      actions={
        <>
          <button
            className="btnD"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              await onConfirm();
              onClose();
            }}
          >
            {busy ? "Deleting…" : "Delete"}
          </button>
          <button className="btnS" onClick={onClose}>
            Cancel
          </button>
        </>
      }
    >
      <p>It will be removed from your portfolio. This can't be undone.</p>
    </Dialog>
  );
}

/** A small form in a dialog. fields: [{ key, label, type?: "textarea", placeholder? }] */
export function FormDialog({ title, fields, initial, onSave, onClose, children }) {
  const [v, setV] = useState(initial);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e?.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await onSave(v);
      onClose();
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  };
  return (
    <Dialog
      title={title}
      onClose={onClose}
      actions={
        <>
          <button className="btnA" onClick={submit} disabled={busy}>
            {busy ? "Saving…" : "Save"}
          </button>
          <button className="btnS" onClick={onClose}>
            Cancel
          </button>
        </>
      }
    >
      <form className="form stacked" onSubmit={submit}>
        {fields.map((f) => (
          <Field key={f.key} label={f.label}>
            {f.type === "textarea" ? (
              <textarea rows={3} value={v[f.key] || ""} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            ) : (
              <input value={v[f.key] || ""} placeholder={f.placeholder} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            )}
          </Field>
        ))}
        {children?.(v, setV)}
        {err && <p className="err-text">{err}</p>}
        <button hidden />
      </form>
    </Dialog>
  );
}

export function OrderButtons({ index, length, onMove }) {
  return (
    <div className="ord">
      <button disabled={index === 0} onClick={() => onMove(index, index - 1)} aria-label="Move up">
        ▲
      </button>
      <button disabled={index === length - 1} onClick={() => onMove(index, index + 1)} aria-label="Move down">
        ▼
      </button>
    </div>
  );
}

export const move = (arr, from, to) => {
  const a = [...arr];
  const [x] = a.splice(from, 1);
  a.splice(to, 0, x);
  return a;
};

export function IconBtn({ name, label, onClick }) {
  return (
    <button className="ib" onClick={onClick} aria-label={label} title={label}>
      <Icon name={name} />
    </button>
  );
}

export function useAction() {
  const toast = useSystem((s) => s.toast);
  return async (fn, ok) => {
    try {
      await fn();
      if (ok) toast(ok);
    } catch (err) {
      toast("Couldn't save", err.message);
    }
  };
}

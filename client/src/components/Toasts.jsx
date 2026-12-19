import Icon from "./Icon.jsx";
import { useSystem } from "../store/system.js";

export default function Toasts() {
  const toasts = useSystem((s) => s.toasts);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <Icon name="user" />
          <div>
            <b>{t.title}</b>
            {t.text}
          </div>
        </div>
      ))}
    </div>
  );
}

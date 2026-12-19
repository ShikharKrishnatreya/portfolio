import { useContent } from "../store/content.js";

const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("") || "?";

/** Profile photo if one is uploaded, otherwise initials. */
export default function Avatar({ size = 34, className = "" }) {
  const profile = useContent((s) => s.profile);
  const url = profile.photo?.url;
  return (
    <div
      className={`avatar ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36, ...(url ? { backgroundImage: `url("${url}")` } : {}) }}
      role="img"
      aria-label={profile.name}
    >
      {!url && initials(profile.name)}
    </div>
  );
}

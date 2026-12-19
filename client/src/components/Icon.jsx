import { useId } from "react";
import { ICONS } from "../constants/icons.js";

/**
 * Renders one of the built-in SVG icons (static strings from constants/icons.js).
 * Gradient ids are made unique per instance: if two icons shared an id and the first was
 * inside something hidden (like the closed Start menu), the second would render blank.
 */
export default function Icon({ name, className = "", size, style }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  let svg = ICONS[name] || "";
  if (svg.includes('id="')) svg = svg.replace(/id="([\w-]+)"/g, `id="$1-${uid}"`).replace(/url\(#([\w-]+)\)/g, `url(#$1-${uid})`);
  const s = size ? { width: size, height: size, ...style } : style;
  return <span className={`ico ${className}`} style={s} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}

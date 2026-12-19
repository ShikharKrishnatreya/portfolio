import { WALLPAPERS } from "../constants/index.js";
import { useSystem } from "../store/system.js";

/** The Windows 11 "bloom" wallpaper, drawn with CSS so it stays sharp at any size. */
export default function Wallpaper({ className = "", name }) {
  const current = useSystem((s) => s.wallpaper);
  const wp = WALLPAPERS[name || current] || WALLPAPERS.bloom;
  const [a, b, c] = wp.petals;
  const petals = [a, b, c, b, a];
  return (
    <div className={`wall ${className}`} style={{ "--wall-base": wp.base }}>
      {petals.map((col, i) => (
        <i key={i} style={{ "--petal": col, "--rot": `${-160 + i * 35}deg` }} />
      ))}
    </div>
  );
}

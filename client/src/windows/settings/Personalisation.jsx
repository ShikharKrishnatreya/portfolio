import Icon from "../../components/Icon.jsx";
import Wallpaper from "../../components/Wallpaper.jsx";
import { ACCENTS, WALLPAPERS } from "../../constants/index.js";
import { useSystem } from "../../store/system.js";
import { useContent } from "../../store/content.js";

export default function Personalisation({ go }) {
  const { accent, setAccent, wallpaper, setWallpaper } = useSystem();
  const admin = useContent((s) => s.admin);
  return (
    <>
      <h1>Personalisation</h1>
      <div className="card pz">
        <div className="mini">
          <Wallpaper />
          <span className="mini-bar" />
        </div>
        <div>
          <b>Make it yours</b>
          <small>These choices are saved in your browser only.</small>
        </div>
      </div>

      <div className="sec">Background</div>
      <div className="card">
        <div className="wps">
          {Object.entries(WALLPAPERS).map(([k, w]) => (
            <button key={k} className={`wp${wallpaper === k ? " on" : ""}`} onClick={() => setWallpaper(k)} aria-label={w.label}>
              <Wallpaper name={k} />
              <span>{w.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sec">Accent colour</div>
      <div className="card">
        <div className="sw">
          {ACCENTS.map((c) => (
            <button key={c} className={accent === c ? "on" : ""} style={{ background: c }} onClick={() => setAccent(c)} aria-label={`Accent ${c}`} />
          ))}
        </div>
      </div>

      <div className="sec">Manage content</div>
      <button className="card rowc go" onClick={() => go("profile")}>
        <Icon name="user" />
        <div>
          <b>Edit portfolio content</b>
          <small>Projects, photos, profile, resume — administrator only</small>
        </div>
        {admin ? <span className="chev-r">›</span> : <Icon name="lock" className="lk" />}
      </button>
    </>
  );
}

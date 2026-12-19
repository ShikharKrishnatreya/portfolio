import { EdgeBar } from "./Edge.jsx";
import { useContent, resumeUrl } from "../store/content.js";

export default function Resume() {
  const profile = useContent((s) => s.profile);
  const url = resumeUrl(profile);
  return (
    <div className="edge">
      <EdgeBar url={url.startsWith("/") ? `${location.host}${url}` : url} />
      <div className="resume-actions">
        <a className="btnA" href={url} target="_blank" rel="noopener noreferrer">
          Open in new tab
        </a>
        <a className="btnS" href={url} download="Shikhar_Shukla_Resume.pdf">
          Download
        </a>
      </div>
      <iframe className="resume-frame" src={`${url}#view=FitH`} title="Resume" />
    </div>
  );
}

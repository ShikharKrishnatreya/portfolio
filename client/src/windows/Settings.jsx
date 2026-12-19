import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Avatar from "../components/Avatar.jsx";
import AuthDialog from "./settings/AuthDialog.jsx";
import Personalisation from "./settings/Personalisation.jsx";
import ProfilePage from "./settings/ProfilePage.jsx";
import ProjectsPage from "./settings/ProjectsPage.jsx";
import { AchievementsPage, MessagesPage, PublicationsPage, SkillsPage } from "./settings/ListPages.jsx";
import { useContent } from "../store/content.js";
import { useSystem } from "../store/system.js";

const NAV = [
  { id: "personal", label: "Personalisation", icon: "photos", page: Personalisation },
  { heading: "Manage content" },
  { id: "profile", label: "Profile", icon: "user", page: ProfilePage, admin: true },
  { id: "projects", label: "Projects", icon: "explorer", page: ProjectsPage, admin: true },
  { id: "achievements", label: "Achievements", icon: "trophy", page: AchievementsPage, admin: true },
  { id: "publications", label: "Publications", icon: "edge", page: PublicationsPage, admin: true },
  { id: "skills", label: "Skills", icon: "terminal", page: SkillsPage, admin: true },
  { id: "messages", label: "Messages", icon: "mail", page: MessagesPage, admin: true },
];

export default function Settings() {
  const { admin, status, empty, messages, profile, logout } = useContent();
  const toast = useSystem((s) => s.toast);
  const [page, setPage] = useState("personal");
  const [authFor, setAuthFor] = useState(null);

  // Signing out (or the session expiring) sends you back to the public page
  useEffect(() => {
    if (!admin) setPage("personal");
  }, [admin]);

  const go = (id) => {
    const item = NAV.find((n) => n.id === id);
    if (item?.admin && !admin) return setAuthFor(id);
    setPage(id);
  };

  const Page = NAV.find((n) => n.id === page)?.page || Personalisation;
  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="st">
      <nav className="snav">
        <div className="sme">
          <Avatar size={56} />
          <div>
            <b>{profile.name}</b>
            <small>{admin ? "Administrator" : "Visitor"}</small>
          </div>
        </div>
        {NAV.map((n) =>
          n.heading ? (
            <div key={n.heading} className="sh">
              {n.heading}
            </div>
          ) : (
            <button key={n.id} className={`sn${page === n.id ? " on" : ""}`} onClick={() => go(n.id)}>
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.admin && !admin && <Icon name="lock" className="lk" />}
              {n.id === "messages" && admin && unread > 0 && <em>{unread}</em>}
            </button>
          )
        )}
        {admin && (
          <button className="sn so" onClick={() => logout().then(() => toast("Signed out"))}>
            <span>Sign out of admin</span>
          </button>
        )}
      </nav>

      <main className="spage" key={page}>
        {admin && status === "offline" && <div className="banner warn">Can't reach the API right now, so changes can't be saved.</div>}
        {admin && empty && page !== "personal" && (
          <div className="banner warn">
            Your database is empty, so the site is showing its built-in content. Run <code>npm run seed</code> in the server folder to copy it into the database, then refresh.
          </div>
        )}
        <Page go={go} />
      </main>

      {authFor && (
        <AuthDialog
          onClose={() => setAuthFor(null)}
          onDone={() => {
            setPage(authFor);
            setAuthFor(null);
            toast("Signed in as administrator");
          }}
        />
      )}
    </div>
  );
}

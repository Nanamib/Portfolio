import { useState } from "react";
import { apps } from "./apps";
import { profile } from "./content";
import AppWindow from "./AppWindow";

export default function App() {
  const [dark, setDark] = useState(false);
  const [openId, setOpenId] = useState("readme");
  const app = apps[openId];

  return (
    <div className={`desktop ${dark ? "dark" : ""}`}>
      <header className="menubar">
        <strong>{profile.name}</strong>
        <button onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
      </header>

      <nav className="icons" aria-label="Apps">
        {Object.entries(apps).map(([id, app]) => (
          <button key={id} onClick={() => setOpenId(id)}>
            <span className="emoji" aria-hidden="true">{app.icon}</span>
            {app.title}
          </button>
        ))}
      </nav>

      {app && (
        <AppWindow title={app.title} onClose={() => setOpenId(null)}>
          <app.Component open={setOpenId} />
        </AppWindow>
      )}
    </div>
  );
}

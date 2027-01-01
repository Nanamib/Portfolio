import { useState } from "react";
import { apps } from "./apps";
import { profile } from "./content";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`desktop ${dark ? "dark" : ""}`}>
      <header className="menubar">
        <strong>{profile.name}</strong>
        <button onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
      </header>

      <nav className="icons" aria-label="Apps">
        {Object.entries(apps).map(([id, app]) => (
          <button key={id}>
            <span className="emoji" aria-hidden="true">{app.icon}</span>
            {app.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
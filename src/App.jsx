// Put it together: menu bar, icons, windows, dock.
import { useState } from "react";
import { apps } from "./apps";
import { profile } from "./content";
import AppWindow from "./AppWindow";
import { useWindows } from "./useWindows";

export default function App() {
  const { windows, open, close, update } = useWindows();
  const [dark, setDark] = useState(false);

  return (
    <div className={`desktop ${dark ? "dark" : ""}`}>
      <header className="menubar">
        <strong>{profile.name}</strong>
        <button onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
      </header>

      <nav className="icons" aria-label="Apps">
        {Object.entries(apps).map(([id, app]) => (
          <button key={id} onClick={() => open(id)}>
            <span className="emoji" aria-hidden="true">{app.icon}</span>
            {app.title}
          </button>
        ))}
      </nav>

      <main>
        {windows.map((win) => {
          const { title, Component } = apps[win.id];
          return (
            <AppWindow
              key={win.id}
              win={win}
              title={title}
              onFocus={() => open(win.id)}
              onClose={() => close(win.id)}
              onUpdate={(changes) => update(win.id, changes)}
            >
              <Component open={open} />
            </AppWindow>
          );
        })}
      </main>

      {windows.length > 0 && (
        <nav className="dock" aria-label="Open windows">
          {windows.map((win) => (
            <button key={win.id} className={win.minimized ? "muted" : ""} onClick={() => open(win.id)}>
              {apps[win.id].title}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

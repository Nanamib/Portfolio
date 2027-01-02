import { useState } from "react";
import { apps } from "./apps";
import { profile } from "./content";
import AppWindow from "./AppWindow";
import Clock from "./Clock";
import Dock from "./Dock";
import { useWindows } from "./useWindows";

export default function App() {
  const { windows, open, close, update } = useWindows();
  const [dark, setDark] = useState(false);

  const icons = (side) =>
    Object.entries(apps)
      .filter(([, app]) => app.side === side)
      .map(([id, { title, Icon }]) => (
        <button key={id} className={`icon-${id}`} onClick={() => open(id)}>
          <Icon />
          <span>{title}</span>
        </button>
      ));

  return (
    <div className={`desktop ${dark ? "dark" : ""}`}>
      <header className="menubar">
        <strong>{profile.name}</strong>
        <div>
          <button onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
          <Clock />
        </div>
      </header>

      <nav className="icons" aria-label="Apps">
        <div className="column">{icons("left")}</div>
        <div className="column">{icons("right")}</div>
      </nav>

      <main>
        {windows.map((win) => {
          const app = apps[win.id];
          return (
            <AppWindow
              key={win.id}
              win={win}
              app={app}
              onFocus={() => open(win.id)}
              onClose={() => close(win.id)}
              onUpdate={(changes) => update(win.id, changes)}
            >
              <app.Component />
            </AppWindow>
          );
        })}
      </main>

      <Dock windows={windows} open={open} />
    </div>
  );
}

// Lists open windows
//  It hides until the cursor reaches the bottom 
import { apps } from "./apps";
import "./dock.css";

export default function Dock({ windows, open }) {
  if (windows.length === 0) return null;
  return (
    <div className="dock-zone">
      <nav className="dock" aria-label="Open windows">
        {windows.map((win) => {
          const { title, Icon } = apps[win.id];
          return (
            <button key={win.id} className={win.minimized ? "minimized" : ""} onClick={() => open(win.id)}>
              <Icon />
              <span>{title}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

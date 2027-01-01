// The window frame, including dragging.
import { useRef } from "react";

export default function AppWindow({ win, title, onFocus, onClose, onUpdate, children }) {
  const grab = useRef(null); // where on the title bar the pointer grabbed

  const startDrag = (e) => {
    if (win.maximized || e.target.closest("button")) return;
    grab.current = { x: e.clientX - win.x, y: e.clientY - win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const drag = (e) => {
    if (!grab.current) return;
    // The limits keep the title bar reachable.
    const x = Math.min(Math.max(e.clientX - grab.current.x, 0), window.innerWidth - 160);
    const y = Math.min(Math.max(e.clientY - grab.current.y, 44), window.innerHeight - 110);
    onUpdate({ x, y });
  };

  const stopDrag = () => { grab.current = null; };

  return (
    <section
      className={`window ${win.maximized ? "maximized" : ""}`}
      style={{ left: win.x, top: win.y, zIndex: win.z }}
      hidden={win.minimized}
      aria-label={title}
      onPointerDown={onFocus}
    >
      <header
        className="titlebar"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <span>{title}</span>
        <div>
          <button aria-label={`Minimize ${title}`} onClick={() => onUpdate({ minimized: true })}>–</button>
          <button
            className="maximize"
            aria-label={`${win.maximized ? "Restore" : "Maximize"} ${title}`}
            onClick={() => onUpdate({ maximized: !win.maximized })}
          >□</button>
          <button aria-label={`Close ${title}`} onClick={onClose}>×</button>
        </div>
      </header>
      <div className="content">{children}</div>
    </section>
  );
}

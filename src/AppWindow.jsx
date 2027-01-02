// The window frame, including dragging.
import { useEffect, useRef } from "react";
import ResizeHandles from "./ResizeHandles";

export default function AppWindow({ win, app, onFocus, onClose, onUpdate, children }) {
  const { title } = app;
  const resized = win.width !== undefined;
  const size = resized
    ? { width: win.width, height: win.height, maxWidth: "none", maxHeight: "none" }
    : { width: app.width, height: app.height };
  const grab = useRef(null); // where on the title bar the pointer grabbed

  const frame = useRef(null);

  // Clicks inside an iframe never reach React. The page losing focus to an
  // iframe in this window is how we know to bring the window forward.
  useEffect(() => {
    const onBlur = () => {
      if (frame.current.contains(document.activeElement)) onFocus();
    };
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, [onFocus]);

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
      ref={frame}
      className={`window ${win.maximized ? "maximized" : ""}`}
      style={{ left: win.x, top: win.y, zIndex: win.z, ...size }}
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
        <div className="lights">
          <button className="close" aria-label={`Close ${title}`} onClick={onClose}>×</button>
          <button className="minimize" aria-label={`Minimize ${title}`} onClick={() => onUpdate({ minimized: true })}>–</button>
          <button
            className="maximize"
            aria-label={`${win.maximized ? "Restore" : "Maximize"} ${title}`}
            onClick={() => onUpdate({ maximized: !win.maximized })}
          >+</button>
        </div>
        <span>{title}</span>
      </header>
      <div className="content">{children}</div>
      {!win.maximized && <ResizeHandles frame={frame} onUpdate={onUpdate} />}
    </section>
  );
}

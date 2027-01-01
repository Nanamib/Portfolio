// The window manager
// One array describes every open window
import { useCallback, useEffect, useState } from "react";
import { apps } from "./apps";

const isApp = (id) => Object.hasOwn(apps, id);
const topZ = (windows) => Math.max(0, ...windows.map((w) => w.z));

// Returns a new array with this window open and in front.
function bringToFront(windows, id) {
  const z = topZ(windows) + 1;
  if (windows.some((w) => w.id === id)) {
    return windows.map((w) => (w.id === id ? { ...w, z, minimized: false } : w));
  }
  // Start centered, then step down and right for each window already open.
  const offset = windows.length * 28;
  const x = Math.max(0, (window.innerWidth - apps[id].width) / 2 + offset);
  return [...windows, { id, z, x, y: 72 + offset, minimized: false, maximized: false }];
}

function firstWindows() {
  const start = bringToFront([], "about");
  const linked = window.location.hash.slice(1); // "/#projects" opens Projects
  return isApp(linked) ? bringToFront(start, linked) : start;
}

export function useWindows() {
  const [windows, setWindows] = useState(firstWindows);

  const open = useCallback((id) => {
    setWindows((current) => bringToFront(current, id));
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  const close = (id) => {
    setWindows((current) => current.filter((w) => w.id !== id));
    if (window.location.hash === `#${id}`) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const update = (id, changes) =>
    setWindows((current) => current.map((w) => (w.id === id ? { ...w, ...changes } : w)));

  useEffect(() => {
    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      if (isApp(id)) open(id);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [open]);

  return { windows, open, close, update };
}
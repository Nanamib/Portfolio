import { useRef } from "react";
import "./resize.css";

const MIN_WIDTH = 320;
const MIN_HEIGHT = 220;
const MENU_BAR = 40;

// n, s, e, w are compass directions: "se" is the bottom-right corner.
const edges = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function ResizeHandles({ frame, onUpdate }) {
  const start = useRef(null); // the window's edges when you pressed

  const begin = (e) => {
    const { left, top, right, bottom } = frame.current.getBoundingClientRect();
    start.current = { left, top, right, bottom, mouseX: e.clientX, mouseY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const resize = (e, edge) => {
    if (!start.current) return;
    const moveX = e.clientX - start.current.mouseX;
    const moveY = e.clientY - start.current.mouseY;
    let { left, top, right, bottom } = start.current;

    if (edge.includes("e")) right = clamp(right + moveX, left + MIN_WIDTH, window.innerWidth);
    if (edge.includes("w")) left = clamp(left + moveX, 0, right - MIN_WIDTH);
    if (edge.includes("s")) bottom = clamp(bottom + moveY, top + MIN_HEIGHT, window.innerHeight);
    if (edge.includes("n")) top = clamp(top + moveY, MENU_BAR, bottom - MIN_HEIGHT);

    onUpdate({ x: left, y: top, width: right - left, height: bottom - top });
  };

  const end = () => { start.current = null; };

  return edges.map((edge) => (
    <div
      key={edge}
      className={`resize resize-${edge}`}
      onPointerDown={begin}
      onPointerMove={(e) => resize(e, edge)}
      onPointerUp={end}
      onPointerCancel={end}
    />
  ));
}

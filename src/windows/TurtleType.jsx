// Runs the typing test from public/turtletype in its own small page (an iframe),
// so its styles and keyboard handling stay separate from the desktop.
export default function TurtleType() {
  return <iframe className="app-frame" src="/turtletype/index.html" title="TurtleType typing test" />;
}

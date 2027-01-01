export default function AppWindow({ title, onClose, children }) {
  return (
    <section className="window" style={{ left: 150, top: 70 }} aria-label={title}>
      <header className="titlebar">
        <span>{title}</span>
        <button aria-label={`Close ${title}`} onClick={onClose}>×</button>
      </header>
      <div className="content">{children}</div>
    </section>
  );
}

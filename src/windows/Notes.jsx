// About Me: a small notes app
// The sidebar picks which note to show
import { useState } from "react";
import { about, profile } from "../content";

const notes = [
  {
    title: "About Me",
    body: <><p className="lead">{profile.intro}</p><p>{profile.about}</p></>,
  },
  { title: "Education", body: <p>{about.education}</p> },
  {
    title: "Skills",
    body: Object.entries(about.skills).map(([group, list]) => (
      <div key={group}><h3>{group}</h3><p>{list}</p></div>
    )),
  },
  {
    title: "Activities",
    body: <ul>{about.activities.map((item) => <li key={item}>{item}</li>)}</ul>,
  },
];

export default function Notes() {
  const [selected, setSelected] = useState(0);
  const [showList, setShowList] = useState(true);
  const [large, setLarge] = useState(false);
  const note = notes[selected];

  return (
    <div className="notes">
      {showList && (
        <nav className="notes-list" aria-label="Notes">
          {notes.map((n, i) => (
            <button key={n.title} aria-pressed={i === selected} onClick={() => setSelected(i)}>
              {n.title}
            </button>
          ))}
        </nav>
      )}
      <div className="notes-main">
        <div className="toolbar end">
          <button aria-pressed={large} aria-label="Larger text" title="Larger text" onClick={() => setLarge(!large)}>Aa</button>
          <button aria-pressed={showList} aria-label="Show note list" title="Show note list" onClick={() => setShowList(!showList)}>☰</button>
        </div>
        <article className={`page ${large ? "large" : ""}`}>
          <h2>{note.title}</h2>
          {note.body}
        </article>
      </div>
    </div>
  );
}

// A file browser used by both Projects and Experience.
// openItem is null while you see all the files, or the file you clicked.
import { useState } from "react";
import { FileIcon } from "../icons";

export default function Folder({ name, items }) {
  const [openItem, setOpenItem] = useState(null);

  return (
    <div className="folder">
      <div className="toolbar">
        <button disabled={!openItem} onClick={() => setOpenItem(null)}>‹ Back</button>
        <span className="path">{name}{openItem && ` / ${openItem.title}`}</span>
      </div>

      {openItem ? (
        <article className="page">
          <h2>{openItem.title}</h2>
          <p className="muted">{openItem.subtitle}</p>
          {openItem.details}
        </article>
      ) : (
        <div className="files">
          {items.map((item) => (
            <button key={item.title} onClick={() => setOpenItem(item)}>
              <FileIcon />
              <span>{item.label ?? item.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

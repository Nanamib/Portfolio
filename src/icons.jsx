// Original icons, drawn as SVG
// Colors come from the CSS variables in index.css
function Svg({ children }) {
  return <svg className="glyph" viewBox="0 0 64 64" aria-hidden="true">{children}</svg>;
}

export function ContactIcon() {
  return (
    <Svg>
      <path d="M26 4h12v12H26z" fill="var(--icon-dark)" />
      <rect x="10" y="12" width="44" height="48" rx="8" fill="var(--icon-coral)" />
      <circle cx="32" cy="31" r="7" fill="#fff" />
      <path d="M19 51c1-8 6-11 13-11s12 3 13 11z" fill="#fff" />
    </Svg>
  );
}

export function NotesIcon() {
  return (
    <Svg>
      <path d="M18 6h22l14 14v32a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="var(--icon-mint)" />
      <path d="M40 6l14 14H44a4 4 0 0 1-4-4z" fill="var(--icon-dark)" />
      <path d="M21 31h22M21 39h22M21 47h13" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </Svg>
  );
}

export function FolderIcon() {
  return (
    <Svg>
      <path d="M6 18a6 6 0 0 1 6-6h13l7 7h20a6 6 0 0 1 6 6v6H6z" fill="var(--icon-dark)" />
      <rect x="6" y="25" width="52" height="29" rx="6" fill="var(--icon-blue)" />
    </Svg>
  );
}

export function FileIcon() {
  return (
    <Svg>
      <path d="M18 6h22l14 14v32a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="var(--icon-blue)" />
      <path d="M40 6l14 14H44a4 4 0 0 1-4-4z" fill="var(--icon-dark)" />
    </Svg>
  );
}

export function TrashIcon() {
  return (
    <Svg>
      <path d="M14 22h36l-3 32a6 6 0 0 1-6 5H23a6 6 0 0 1-6-5z" fill="var(--icon-gray)" />
      <path d="M10 16h44M26 9h12" stroke="var(--icon-dark)" strokeWidth="6" strokeLinecap="round" />
    </Svg>
  );
}

export function TurtleIcon() {
  return (
    <Svg>
      <g fill="var(--icon-dark)">
        <circle cx="53" cy="33" r="8" />
        <rect x="13" y="40" width="11" height="14" rx="5" />
        <rect x="36" y="40" width="11" height="14" rx="5" />
      </g>
      <path d="M6 44a24 27 0 0 1 48 0z" fill="var(--icon-mint)" />
      <path d="M21 42l4-11h10l4 11M25 31l-5-6M35 31l5-6" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

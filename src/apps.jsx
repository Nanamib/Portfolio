// Every app on the desktop. "side" is the column its icon sits in.
import { ContactIcon, FolderIcon, NotesIcon, TrashIcon } from "./icons";

// Stand-in for apps that come in a later commit.
const NotBuilt = () => <p className="empty">Coming soon.</p>;
const Trash = () => <p className="empty">Trash is empty.</p>;

export const apps = {
  contact: { title: "Contact", Icon: ContactIcon, side: "left", width: 360, height: 400, Component: NotBuilt },
  about: { title: "About Me", Icon: NotesIcon, side: "left", width: 680, height: 460, Component: NotBuilt },
  projects: { title: "Projects", Icon: FolderIcon, side: "right", width: 640, height: 460, Component: NotBuilt },
  resume: { title: "Resume", Icon: FolderIcon, side: "right", width: 720, height: 580, Component: NotBuilt },
  experience: { title: "Experience", Icon: FolderIcon, side: "right", width: 640, height: 460, Component: NotBuilt },
  trash: { title: "Trash", Icon: TrashIcon, side: "right", width: 360, height: 240, Component: Trash },
};

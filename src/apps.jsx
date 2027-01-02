import { ContactIcon, FolderIcon, NotesIcon, TrashIcon } from "./icons";
import Contact from "./windows/Contact";
import Notes from "./windows/Notes";
import Projects from "./windows/Projects";
import Experience from "./windows/Experience";

const NotBuilt = () => <p className="empty">Coming soon.</p>;
const Trash = () => <p className="empty">Trash is empty.</p>;

export const apps = {
  contact: { title: "Contact", Icon: ContactIcon, side: "left", width: 360, height: 400, Component: Contact },
  about: { title: "About Me", Icon: NotesIcon, side: "left", width: 680, height: 460, Component: Notes },
  projects: { title: "Projects", Icon: FolderIcon, side: "right", width: 640, height: 460, Component: Projects },
  resume: { title: "Resume", Icon: FolderIcon, side: "right", width: 720, height: 580, Component: NotBuilt },
  experience: { title: "Experience", Icon: FolderIcon, side: "right", width: 640, height: 460, Component: Experience },
  trash: { title: "Trash", Icon: TrashIcon, side: "right", width: 360, height: 240, Component: Trash },
};

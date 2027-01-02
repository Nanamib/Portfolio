// Shows public/resume.pdf
// Phones can't preview PDFs reliably, so they get the links
import { profile } from "../content";

export default function Resume() {
  return (
    <div className="resume">
      <div className="toolbar end">
        <a href={profile.resume} target="_blank" rel="noreferrer">Open in new tab</a>
        <a href={profile.resume} download="Nanami-Buchanan-Resume.pdf">Download</a>
      </div>
      <iframe src={`${profile.resume}#navpanes=0&view=FitH`} title={`${profile.name}'s résumé`} />
      <p className="phone-only">Use the links above to read my résumé on your phone.</p>
    </div>
  );
}

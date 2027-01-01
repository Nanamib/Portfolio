// Each "app" is a normal component that fills a window.
import { useState } from "react";
import { about, experience, profile, projects } from "./content";

function Readme({ open }) {
  return (
    <>
      <h1>Hi, I'm {profile.name}</h1>
      <p className="lead">{profile.intro}</p>
      <p>{profile.about}</p>
      <div className="actions">
        <button className="primary" onClick={() => open("projects")}>See my projects</button>
        <button onClick={() => open("resume")}>Résumé</button>
        <button onClick={() => open("contact")}>Contact</button>
      </div>
    </>
  );
}

function Projects() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return (
    <div className="projects">
      <nav aria-label="Projects">
        {projects.map((p, i) => (
          <button key={p.name} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {p.name}
          </button>
        ))}
      </nav>
      <article>
        <h2>{project.name}</h2>
        <p className="muted">{project.tech}</p>
        {project.problem && <><h3>Problem</h3><p>{project.problem}</p></>}
        {project.built && <><h3>What I built</h3><p>{project.built}</p></>}
        {project.challenge && <><h3>Hardest part</h3><p>{project.challenge}</p></>}
        {project.result && <><h3>Result</h3><p>{project.result}</p></>}
        {project.code && <a href={project.code}>View the code</a>}
      </article>
    </div>
  );
}

function Experience() {
  return (
    <>
      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.place}>
          <h3>{job.role}</h3>
          <p className="muted">{job.place}, {job.dates}</p>
          <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}
    </>
  );
}

function About() {
  return (
    <>
      <h2>About me</h2>
      <h3>Education</h3><p>{about.education}</p>
      {Object.entries(about.skills).map(([group, list]) => (
        <div key={group}><h3>{group}</h3><p>{list}</p></div>
      ))}
      <h3>Activities</h3>
      <ul>{about.activities.map((item) => <li key={item}>{item}</li>)}</ul>
    </>
  );
}

function Resume() {
  return (
    <>
      <h2>Résumé</h2>
      <p>Open it in a new tab, or download a copy.</p>
      <div className="actions">
        <a href={profile.resume} target="_blank" rel="noreferrer">Open PDF</a>
        <a href={profile.resume} download>Download</a>
      </div>
    </>
  );
}

function Contact() {
  return (
    <>
      <h2>Contact</h2>
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      {profile.github && <p><a href={profile.github}>GitHub</a></p>}
      <p><a href={profile.linkedin}>LinkedIn</a></p>
    </>
  );
}

// To add an app, write a component above and add one line here.
export const apps = {
  readme: { title: "README.md", icon: "📄", Component: Readme },
  projects: { title: "Projects", icon: "📁", Component: Projects },
  experience: { title: "Experience", icon: "💼", Component: Experience },
  about: { title: "About me", icon: "👋", Component: About },
  resume: { title: "Résumé", icon: "📋", Component: Resume },
  contact: { title: "Contact", icon: "✉️", Component: Contact },
};

import { profile } from "../content";

export default function Contact() {
  const initials = profile.name.split(" ").map((word) => word[0]).join("");
  return (
    <div className="contact">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <h2>{profile.name}</h2>
      <dl>
        <dt>Email</dt>
        <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
        <dt>LinkedIn</dt>
        <dd><a href={profile.linkedin} target="_blank" rel="noreferrer">View profile</a></dd>
        {profile.github && (
          <>
            <dt>GitHub</dt>
            <dd><a href={profile.github} target="_blank" rel="noreferrer">View profile</a></dd>
          </>
        )}
      </dl>
    </div>
  );
}

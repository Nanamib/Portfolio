import { experience } from "../content";
import Folder from "./Folder";

const items = experience.map((job) => ({
  title: job.role,
  label: job.place, // the file shows the company; the page shows the role
  subtitle: `${job.place}, ${job.dates}`,
  details: <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>,
}));

export default function Experience() {
  return <Folder name="Experience" items={items} />;
}

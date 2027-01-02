import { projects } from "../content";
import Folder from "./Folder";

const items = projects.map((p) => ({
  title: p.name,
  subtitle: p.tech,
  details: (
    <>
      {p.problem && <><h3>Problem</h3><p>{p.problem}</p></>}
      {p.built && <><h3>What I built</h3><p>{p.built}</p></>}
      {p.challenge && <><h3>Hardest part</h3><p>{p.challenge}</p></>}
      {p.result && <><h3>Result</h3><p>{p.result}</p></>}
      {p.code && <p className="more"><a href={p.code} target="_blank" rel="noreferrer">View the code</a></p>}
    </>
  ),
}));

export default function Projects() {
  return <Folder name="Projects" items={items} />;
}

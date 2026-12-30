import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * The standard section opener: a small way-marker, the heading and an optional
 * lead. With `split` the lead sits to the right of the heading.
 */
export function SectionHead({ way, title, id, lead, split = false }: { way: string; title: ReactNode; id: string; lead?: ReactNode; split?: boolean }) {
  const heading = (
    <>
      <p className="way">{way}</p>
      <h2 id={id}>{title}</h2>
    </>
  );
  if (split) {
    return (
      <Reveal className="head head--split">
        <div className="head" style={{ margin: 0 }}>{heading}</div>
        <p className="lead">{lead}</p>
      </Reveal>
    );
  }
  return (
    <Reveal className="head">
      {heading}
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

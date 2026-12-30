import { Reveal } from "./Reveal";

export type FeatureGroup = { title: string; items: string[] };

/** "The full manifest": every feature, grouped. */
export function FeatureIndex({ title, id, groups }: { title: string; id: string; groups: FeatureGroup[] }) {
  return (
    <section className="section all" aria-labelledby={id}>
      <div className="wrap">
        <Reveal className="head"><p className="way">The full manifest</p><h2 id={id}>{title}</h2></Reveal>
        <Reveal className="index">
          {groups.map((g) => (
            <section key={g.title}>
              <h4>{g.title}</h4>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

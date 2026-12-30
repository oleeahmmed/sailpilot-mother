import { Icon } from "./Icon";

/** A short list of ticked points, each with a one-line explanation. */
export function Ticks({ items }: { items: [title: string, detail: string][] }) {
  return (
    <ul className="ticks">
      {items.map(([title, detail]) => (
        <li key={title}><Icon name="check" /><span><b>{title}</b><small>{detail}</small></span></li>
      ))}
    </ul>
  );
}

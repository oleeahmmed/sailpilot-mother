import { code39 } from "@/lib/barcode";

/** A real Code 39 barcode, drawn as SVG bars. */
export function Barcode({ text }: { text: string }) {
  const { clean, bars, width } = code39(text);
  return (
    <svg className="barcode" viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" role="img" aria-label={`Barcode ${clean}`} fill="currentColor">
      {bars.map((b) => <rect key={b.x} x={b.x} width={b.w} height={40} />)}
    </svg>
  );
}

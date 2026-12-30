import { qrPath } from "@/lib/qr";

export function QrCode({ text }: { text: string }) {
  const { n, d } = qrPath(text);
  return (
    <svg viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" role="img" aria-label="Sample wallet QR code" fill="currentColor">
      <path d={d} />
    </svg>
  );
}

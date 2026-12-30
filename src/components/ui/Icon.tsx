const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "M4 12.5l5 5L20 6.5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  cart: "M3 4h2l2.2 11h11l2-8H6M9 20h.01M17 20h.01",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4 4 0 0112 7.5a4 4 0 017.500 2.3C19.500 15.4 12 20 12 20z",
  mic: "M12 15a3 3 0 003-3V6a3 3 0 00-6 0v6a3 3 0 003 3zM5 11a7 7 0 0014 0M12 18v3",
  truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4zM17 19a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4z",
  shield: "M12 3l7 3v5c0 5-3.5 8.3-7 10-3.500-1.7-7-5-7-10V6zM9 12l2 2 4-4",
  box: "M12 3l8 4.5v9L12 21l-8-4.500v-9zM4 7.500l8 4.5 8-4.500M12 12v9",
  wifi: "M2.500 9a15 15 0 0119 0M6 12.500a10 10 0 0112 0M9.500 16a5 5 0 015 0M12 19.500h.01",
  wifiOff: "M3 3l18 18M2.500 9a15 15 0 015-3M12 5a15 15 0 019.500 4M6 12.500a10 10 0 014-2.300M15 11a10 10 0 013 1.500M9.500 16a5 5 0 015 0M12 19.500h.01",
  print: "M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z",
  lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3",
  send: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
  play: "M8 5l11 7-11 7z",
} as const;

export type IconName = keyof typeof PATHS;

/** One icon set on a 24 grid with a 1.6 stroke. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

import Link from "next/link";

/** The company logo, from sailpilot-landing/Logo SVG/Sailpilot Logo.svg. */
export function Brand() {
  return (
    <Link className="brand" href="/">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/sailpilot-logo.svg" alt="Sailpilot" width={136} height={36} />
    </Link>
  );
}

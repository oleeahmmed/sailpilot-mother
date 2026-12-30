"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { inView, prefersReduced } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Segmented } from "@/components/ui/Segmented";
import { Storefront } from "@/components/mocks/Storefront";

/* Palettes from the product's 12 themes: name, best for, hue, sat, colour, radius, heading font, bg hue, bg sat. */
type Theme = [name: string, use: string, h: number, s: number, c: string, r: number, font: string, bh: number, bs: number];
const THEMES: Theme[] = [
  ["Studio Neutral", "Any category, the default", 222, 33, "#1f2942", 6, "var(--body)", 60, 11],
  ["Ocean Blue", "General and services", 217, 73, "#1e6be6", 8, '"Nunito T"', 225, 33],
  ["Rose", "Fashion and beauty", 347, 63, "#d0254a", 12, '"DMSerif T"', 345, 33],
  ["Forest Green", "Grocery and organic", 142, 58, "#1b7e3f", 10, '"Nunito T"', 135, 33],
  ["Festive Red", "Food and sweets", 0, 65, "#db2424", 8, '"Nunito T"', 0, 33],
  ["Royal Sapphire", "Electronics and tech", 243, 67, "#5048e5", 6, "var(--body)", 240, 33],
  ["Plum & Wine", "Boutique and gifts", 343, 67, "#a1123a", 12, '"Cormorant T"', 345, 33],
  ["Graphite & Steel", "Premium and minimal", 217, 29, "#1d283a", 2, "var(--body)", 220, 16],
  ["Lagoon Teal", "Gadgets and lifestyle", 189, 76, "#0b7b8e", 10, '"Nunito T"', 195, 33],
  ["Terracotta Atelier", "Handloom and craft", 11, 54, "#9b3c27", 0, '"Spectral T"', 20, 33],
  ["Sage Garden", "Plants, home and décor", 152, 35, "#2f6a4e", 14, '"Nunito T"', 150, 33],
  ["Soft Berry", "Skincare and beauty", 338, 45, "#8e2f52", 16, '"DMSerif T"', 345, 33],
];

const lighten = (hex: string, amt: number) =>
  "#" + hex.slice(1).match(/../g)!.map((h) => Math.round(parseInt(h, 16) + (255 - parseInt(h, 16)) * amt).toString(16).padStart(2, "0")).join("");

function themeVars([, , h, s, c, r, font, bh, bs]: Theme, dark: boolean): CSSProperties {
  return {
    "--s-primary": dark ? lighten(c, c === "#1f2942" || c === "#1d283a" ? 0.78 : 0.34) : c,
    "--s-on": dark ? "#0c1118" : "#fff",
    "--s-bg": dark ? `hsl(${h} 18% 8%)` : `hsl(${bh} ${bs}% 97%)`,
    "--s-card": dark ? `hsl(${h} 14% 13%)` : "#fff",
    "--s-fg": dark ? "#eef0f3" : `hsl(${h} 30% 12%)`,
    "--s-soft": dark ? `hsl(${h} 34% 20%)` : `hsl(${h} ${Math.min(s, 55)}% 91%)`,
    "--s-radius": `${r / 14}em`,
    "--s-head": font,
  } as CSSProperties;
}

/** Twelve themes: pick one and the sample shop changes. Cycles on its own until the visitor chooses. */
export function ThemeStudio() {
  const [current, setCurrent] = useState(0);
  const [dark, setDark] = useState(false);
  const [auto, setAuto] = useState(true);
  const [cycling, setCycling] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = view.current;
    if (!el || !auto || prefersReduced()) return;
    let timer = 0;
    const off = inView(el, () => { setCycling(true); timer = window.setInterval(() => setCurrent((c) => (c + 1) % THEMES.length), 3200); }, () => { clearInterval(timer); setCycling(false); }, 0.4);
    return () => { off(); clearInterval(timer); setCycling(false); };
  }, [auto]);

  useEffect(() => {
    const l = list.current;
    if (!l || l.scrollWidth <= l.clientWidth) return;
    const on = l.children[current] as HTMLElement;
    l.scrollTo({ left: on.offsetLeft - l.offsetLeft - 8, behavior: "smooth" });
  }, [current]);

  const [name, use] = THEMES[current];
  return (
    <section className="section themes" id="themes" aria-labelledby="themesTitle">
      <div className="wrap">
        <SectionHead
          split way="Your storefront" id="themesTitle" title="Twelve themes. Pick one and watch the shop change"
          lead="Each theme carries its own colours, heading type and corner shape, in light and dark. Preview it with your store name before you publish, or set your own brand colour."
        />
        <Reveal className="studio">
          <div className="studio__rail">
            <div className="studio__list" ref={list} role="group" aria-label="Store themes">
              {THEMES.map(([n, u, h, s, c, r], i) => (
                <button
                  key={n} type="button" data-v={i} aria-pressed={i === current}
                  className={cycling && i === current ? "is-auto" : undefined}
                  style={{ "--c": c, "--c2": `hsl(${h} ${s}% 90%)`, "--r": `${Math.max(2, r * 0.7)}px` } as CSSProperties}
                  onClick={() => { setAuto(false); setCurrent(i); }}
                >
                  <i /><span><b>{n}</b><small>{u}</small></span>
                </button>
              ))}
            </div>
          </div>
          <div className="studio__view">
            <div className="studio__tools">
              <p><b>{name}</b><span>{use}</span></p>
              <Segmented
                label="Colour mode" value={dark ? "dark" : "light"} onChange={(v) => setDark(v === "dark")}
                options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]}
              />
            </div>
            <div className="win" ref={view}>
              <div className="win__bar"><i /><i /><i /><span>yourstore.thesailpilot.com</span></div>
              <Storefront name="Your Store" count={4} title="New this week on our shelves" dark={dark} style={themeVars(THEMES[current], dark)} />
            </div>
          </div>
        </Reveal>
        <Reveal as="ul" className="strip">
          <li><b>Home page you arrange</b><span>Hero slider, featured categories, flash sale, best deals and trending shelves</span></li>
          <li><b>Product pages</b><span>Variants, image gallery with video, reviews, specifications, compare</span></li>
          <li><b>Shopper accounts</b><span>Orders, addresses, wishlist, returns, reviews and loyalty points</span></li>
          <li><b>Your own pages</b><span>Header menu, footer, notice ticker, blog, FAQ and policy pages</span></li>
        </Reveal>
      </div>
    </section>
  );
}

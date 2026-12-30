"use client";

import { createContext, useContext, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { wait } from "@/lib/format";
import { inView, prefersReduced } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Segmented } from "@/components/ui/Segmented";
import { Invoice, type InvoiceLine } from "./Invoice";

/* SoftBill AI: type a sentence, watch the invoice fill. */
type Sentence = { label: string; text: string; customer: string; discount?: number; lines: InvoiceLine[] };
const SENTENCES: Sentence[] = [
  { label: "Banglish", text: "rahim traderer er name e ekta invoice banao product pen 5 pcs price 6", customer: "Rahim Traders", lines: [{ name: "Pen", price: 6, qty: 5 }] },
  { label: "বাংলা", text: "করিম স্টোর এর নামে ৫টা কলম ৬ টাকা করে, ২টা খাতা ৪৫ টাকা", customer: "করিম স্টোর", lines: [{ name: "কলম", price: 6, qty: 5 }, { name: "খাতা", price: 45, qty: 2 }] },
  { label: "English", text: "Invoice for Nabila Traders, 3 reams A4 paper at 520 and 1 mouse at 450, 5% discount", customer: "Nabila Traders", discount: 5, lines: [{ name: "A4 paper, ream", price: 520, qty: 3 }, { name: "Mouse", price: 450, qty: 1 }] },
];

type Phase = "typing" | "reading" | "done";
type Sheet = { customer: string; discount: number; lines: InvoiceLine[] };
const BLANK: Sheet = { customer: "", discount: 0, lines: [] };

type Ctx = { index: number; text: string; status: string; sheet: Sheet; pick: (i: number) => void };
const Demo = createContext<Ctx | null>(null);
const useDemo = () => {
  const c = useContext(Demo);
  if (!c) throw new Error("AiSay, AiTabs and AiSheet belong inside <AiDemo>");
  return c;
};

/**
 * The root element of the demo. Plays one sentence after another while it is
 * on screen and exposes its phase as data-state for the styles.
 */
export function AiDemo({ as: Tag = "div", className, id, children }: { as?: ElementType; className?: string; id?: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Listening");
  const [phase, setPhase] = useState<Phase>("typing");
  const [sheet, setSheet] = useState<Sheet>(BLANK);

  const run = useRef(0);
  const on = useRef(false);
  const manual = useRef(false);
  const current = useRef(0);

  const play = useRef<(i: number) => Promise<void>>(async () => {});
  play.current = async (i: number) => {
    const id = ++run.current, s = SENTENCES[i];
    current.current = i; setIndex(i);
    const alive = async (ms: number) => { await wait(ms); return id === run.current; };
    setSheet(BLANK); setText(""); setPhase("typing"); setStatus("Listening");
    if (prefersReduced()) setText(s.text);
    else {
      let typed = "";
      for (const ch of Array.from(s.text)) { typed += ch; setText(typed); if (!(await alive(26))) return; }
    }
    if (!(await alive(350))) return;
    setPhase("reading"); setStatus("Searching your customers and products");
    if (!(await alive(700))) return;
    setPhase("done"); setStatus(`Found ${s.customer}`);
    setSheet({ customer: s.customer, discount: 0, lines: [] });
    for (let n = 1; n <= s.lines.length; n++) {
      if (!(await alive(420))) return;
      setSheet({ customer: s.customer, discount: s.discount || 0, lines: s.lines.slice(0, n).map((l, k) => ({ ...l, fresh: k === n - 1 })) });
      setStatus(`${s.customer}, ${n} ${n > 1 ? "items" : "item"} added. Check, then apply`);
    }
    if (!(await alive(3600))) return;
    if (on.current && !manual.current && !prefersReduced()) void play.current((i + 1) % SENTENCES.length);
  };

  useEffect(() => {
    if (!root.current) return;
    const off = inView(root.current, () => { if (!on.current) { on.current = true; void play.current(current.current); } }, () => { on.current = false; run.current++; }, 0.25);
    // `run` is a play counter, not a DOM ref, so reading it at cleanup is intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => { off(); on.current = false; run.current++; };
  }, []);

  const pick = (i: number) => { manual.current = true; on.current = true; void play.current(i); };

  return (
    <Demo.Provider value={{ index, text, status, sheet, pick }}>
      <Tag ref={root} className={className} id={id} data-state={phase}>{children}</Tag>
    </Demo.Provider>
  );
}

/** The spoken or typed sentence and what the reader is doing. */
export function AiSay({ live }: { live?: "off" }) {
  const { text, status } = useDemo();
  return (
    <div className="say">
      <span className="say__mic"><Icon name="mic" /></span>
      <p className="say__text">{text}</p>
      <p className="say__status" aria-live={live}>{status}</p>
    </div>
  );
}

export function AiTabs() {
  const { index, pick } = useDemo();
  return (
    <Segmented
      label="Example language"
      value={String(index)}
      options={SENTENCES.map((s, i) => ({ value: String(i), label: s.label }))}
      onChange={(v) => pick(Number(v))}
    />
  );
}

/** The invoice that fills in as the sentence is read. */
export function AiSheet() {
  const { sheet } = useDemo();
  return <Invoice customer={sheet.customer} discount={sheet.discount} lines={sheet.lines} stamp="DRAFT" />;
}

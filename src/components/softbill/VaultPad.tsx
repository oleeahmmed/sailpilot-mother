"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Ticks } from "@/components/ui/Ticks";

const PIN = "2580";

/** "Staff can sell without seeing your profit": a PIN pad that unlocks the figures behind it. */
export function VaultPad() {
  const pad = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const [dots, setDots] = useState(0);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("Enter PIN. Try 2580");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const live = useRef("");

  const press = (k: number) => {
    const base = open ? "" : typed;
    const next = base + k;
    live.current = next;
    if (open) setOpen(false);
    pad.current?.classList.remove("is-wrong");
    setMsg("Enter PIN. Try 2580");
    if (next.length < 4) { setTyped(next); setDots(next.length); return; }
    setDots(4);
    if (next === PIN) { setTyped(next); setOpen(true); setMsg("Unlocked. Press a key to lock"); return; }
    /* wrong: shake, then clear the dots */
    if (pad.current) { void pad.current.offsetWidth; pad.current.classList.add("is-wrong"); }
    setMsg("Wrong PIN. Try 2580"); setTyped(""); live.current = "";
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { if (!live.current) setDots(0); }, 360);
  };

  return (
    <section className="section guard dark" id="security" aria-labelledby="guardTitle">
      <div className="wrap guard__in">
        <Reveal className="head" style={{ margin: 0 }}>
          <p className="way">Eyes only</p>
          <h2 id="guardTitle">Staff can sell without seeing your profit</h2>
          <p className="lead">Roles and permissions decide who opens what. Put a PIN on expenses, payroll or reports, and read an activity log of who changed which invoice and when.</p>
          <Ticks items={[["Finalised invoices are locked", "Cancel or duplicate them. The history stays"], ["One account, several companies", "Each company keeps its own books"]]} />
        </Reveal>
        <Reveal className="vaultpad" delay={2}>
          <div className="pad" ref={pad}>
            <p className="pad__title"><Icon name="lock" /><span>{msg}</span></p>
            <div className="pad__dots" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i < dots ? "on" : undefined} />)}</div>
            <div className="pad__keys">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => <button key={n} type="button" onClick={() => press(n)}>{n}</button>)}
            </div>
          </div>
          <div className={`secret${open ? " is-open" : ""}`} aria-hidden={open ? undefined : true}>
            <p><span>Net profit, November</span><b className="num">৳1,84,300</b></p>
            <p><span>Salaries paid</span><b className="num">৳2,06,000</b></p>
            <ul>
              <li><span>Tanvir created INV-A-1042</span><time>10:12</time></li>
              <li><span>Ayesha recorded ৳3,000</span><time>16:20</time></li>
              <li><span>Ayesha changed a price</span><time>17:05</time></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { taka, wait } from "@/lib/format";
import { once, prefersReduced } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

type Id = "A" | "B";
type Entry = { key: number; label: string; amount: number; wait: boolean };
const AMOUNTS = [840, 1260, 310, 2450, 96, 5200, 730];

/**
 * A small model of offline-first syncing. The two computers keep their own
 * invoice series; while the line is down sales wait, and they upload when it returns.
 * State lives in one mutable object with a re-render nudge, as the timers need the live value.
 */
function useSyncModel() {
  const [, bump] = useReducer((n: number) => n + 1, 0);
  const m = useRef({
    online: true, cloud: 0, sold: 0, keys: 0,
    next: { A: 1042, B: 1017 } as Record<Id, number>,
    items: { A: [] as Entry[], B: [] as Entry[] },
    timers: [] as ReturnType<typeof setTimeout>[],
  });

  const upload = useCallback((e: Entry, delay: number) => {
    const s = m.current;
    s.timers.push(setTimeout(() => {
      if (!s.online || !e.wait) return;
      e.wait = false; s.cloud++; bump();
    }, delay));
  }, []);

  const sell = useCallback((id: Id) => {
    const s = m.current;
    const e: Entry = { key: s.keys++, label: `INV-${id}-${s.next[id]++}`, amount: AMOUNTS[s.sold++ % AMOUNTS.length], wait: true };
    s.items[id] = [e, ...s.items[id]].slice(0, 8);
    bump();
    if (s.online) upload(e, 800);
  }, [upload]);

  const toggle = useCallback(() => {
    const s = m.current;
    s.online = !s.online;
    s.timers.forEach(clearTimeout); s.timers = [];
    bump();
    if (s.online) [...s.items.A, ...s.items.B].filter((e) => e.wait).reverse().forEach((e, i) => upload(e, 500 + i * 220));
  }, [upload]);

  return { m, sell, toggle, upload };
}

export function OfflineSync() {
  const { m, sell, toggle, upload } = useSyncModel();
  const root = useRef<HTMLDivElement>(null);
  const s = m.current;

  /* the first three sales, as if the shop had been open a while */
  useEffect(() => {
    const model = m.current;
    if (model.sold === 0) { sell("A"); sell("B"); sell("A"); }
    else [...model.items.A, ...model.items.B].filter((e) => e.wait).forEach((e) => upload(e, 800));
    return () => { model.timers.forEach(clearTimeout); model.timers = []; };
  }, [m, sell, upload]);

  /* show the idea once without being asked: drop the line, sell on both, leave it to the visitor */
  useEffect(() => {
    if (!root.current || prefersReduced()) return;
    let gone = false;
    const off = once(root.current, async () => {
      if (m.current.sold > 3) return;
      await wait(1600); if (gone || m.current.sold > 3 || !m.current.online) return;
      toggle();
      await wait(900); if (gone) return; sell("A");
      await wait(800); if (gone) return; sell("B");
    }, 0.5);
    return () => { gone = true; off(); };
  }, [m, sell, toggle]);

  return (
    <section className="section offline" id="offline" aria-labelledby="offTitle">
      <div className="wrap">
        <SectionHead
          split way="When the line drops" id="offTitle" title="Pull the plug and keep selling"
          lead="Your books live on the device first. Each computer numbers invoices in its own series, so two counters never collide, and changes sync when the connection returns. Try it below."
        />
        <div ref={root}>
        <Reveal className="sync" data-net={s.online ? "on" : "off"}>
          <div className="sync__switch">
            <button type="button" role="switch" aria-checked={s.online} onClick={toggle}>
              <i /><span>{s.online ? "Internet is on" : "Internet is off"}</span>
            </button>
          </div>
          <Device id="A" name="Counter PC" online={s.online} items={s.items.A} onSell={() => sell("A")} />
          <div className="cloud">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H200" /></svg>
            <div className="cloud__box">
              <span><Icon name={s.online ? "wifi" : "wifiOff"} /></span>
              <b>Cloud copy</b>
              <small><span>{s.cloud}</span> invoices</small>
            </div>
          </div>
          <Device id="B" name="Owner’s laptop" online={s.online} items={s.items.B} onSell={() => sell("B")} />
        </Reveal>
        <p className="note" style={{ marginTop: 16 }}>A simulation of how syncing behaves. Cloud sync needs a sign-in and an active subscription.</p>
        </div>
      </div>
    </section>
  );
}

function Device({ id, name, online, items, onSell }: { id: Id; name: string; online: boolean; items: Entry[]; onSell: () => void }) {
  const waiting = items.filter((e) => e.wait).length;
  return (
    <div className="device" data-d={id}>
      <header>
        <b>{name}</b>
        <span className={`pill${!online || waiting > 0 ? " is-wait" : ""}`}>{!online ? `Offline, ${waiting} waiting` : waiting ? "Syncing" : "Synced"}</span>
      </header>
      <ul>
        {items.map((e) => <li key={e.key} className={e.wait ? "wait" : undefined}><span>{e.label}</span><span>{taka(e.amount)}</span><i /></li>)}
      </ul>
      <button type="button" className="btn btn--sm" onClick={onSell}>Make a sale</button>
    </div>
  );
}

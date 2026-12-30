"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { grouped, taka } from "@/lib/format";
import { once } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Segmented } from "@/components/ui/Segmented";

const AGE: [label: string, total: number, debtors: [name: string, invoice: string, due: number][]][] = [
  ["Not yet due", 38500, [["Nabila Traders", "INV-A-1051", 21000], ["Karim Store", "INV-A-1049", 17500]]],
  ["1 to 30 days", 24200, [["Rahim Traders", "INV-A-1042", 2000], ["Sadia Library", "INV-A-1031", 22200]]],
  ["31 to 60 days", 13800, [["Mitali Pharmacy", "INV-A-0988", 13800]]],
  ["61 to 90 days", 6400, [["Shapla Hardware", "INV-A-0921", 6400]]],
  ["Over 90 days", 9600, [["Jamuna Agency", "INV-A-0804", 9600]]],
];
const MAX = Math.max(...AGE.map((a) => a[1]));
const OUTSTANDING = AGE.reduce((s, a) => s + a[1], 0);

type Lang = "bn" | "en";
const KHATA: Record<Lang, { head: string; cols: string[]; rows: string[][]; total: [string, string]; msg: string }> = {
  bn: { head: "রহিম ট্রেডার্স এর হিসাব", cols: ["বিবরণ", "বিক্রি", "জমা"], rows: [["০১ নভে, বিল", "৫,০০০", ""], ["০১ নভে, বিকাশ", "", "৩,০০০"], ["১৮ নভে, ফেরত", "", "৫০০"]], total: ["বাকি", "৳১,৫০০"], msg: "প্রিয় রহিম ট্রেডার্স, আপনার বকেয়া ৳১,৫০০। বিল INV-A-1042। অনুগ্রহ করে পরিশোধ করবেন। ধন্যবাদ, মেঘনা ট্রেডার্স।" },
  en: { head: "Statement for Rahim Traders", cols: ["Entry", "Sale", "Paid"], rows: [["01 Nov, invoice", grouped(5000), ""], ["01 Nov, bKash", "", grouped(3000)], ["18 Nov, return", "", grouped(500)]], total: ["Balance due", "৳1,500"], msg: "Dear Rahim Traders, you have ৳1,500 due on invoice INV-A-1042. Please pay when you can. Thank you, Meghna Traders." },
};

/** Dues by age with the debtors behind each bar, and a statement and reminder in two languages. */
export function Dues() {
  const [age, setAge] = useState(1);
  const [grown, setGrown] = useState(false);
  const [lang, setLang] = useState<Lang>("bn");
  const bars = useRef<HTMLDivElement>(null);
  const k = KHATA[lang];

  useEffect(() => (bars.current ? once(bars.current, () => setGrown(true)) : undefined), []);

  return (
    <section className="section dues" id="dues" aria-labelledby="duesTitle">
      <div className="wrap">
        <SectionHead
          split way="Baki" id="duesTitle" title="See who owes you, and how long it has been"
          lead="Dues are grouped by age. Collect against the oldest bills first, hand over a money receipt, and send a polite reminder."
        />
        <div className="dues__grid">
          <Reveal className="ageing">
            <div className="ageing__top"><b>Outstanding</b><span className="num">{taka(OUTSTANDING)}</span></div>
            <div className={`ageing__bars${grown ? " in" : ""}`} ref={bars} role="group" aria-label="Dues by age, choose a group">
              {AGE.map(([label, v], i) => (
                <button key={label} type="button" aria-pressed={i === age} aria-label={`${label}: ${taka(v)}`} onClick={() => setAge(i)}>
                  <i style={{ "--h": (v / MAX).toFixed(3), "--n": i } as CSSProperties} /><span>{label}</span>
                </button>
              ))}
            </div>
            <ul aria-live="polite">
              {AGE[age][2].map(([n, no, v], i) => (
                <li key={`${age}-${no}`} style={{ animationDelay: `${i * 60}ms` }}>
                  <span>{n}</span><small className="mono">{no}</small><b className="num">{taka(v)}</b>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="khata" delay={2}>
            <div className="khata__top">
              <b>Statement and reminder</b>
              <Segmented<Lang> label="Language" value={lang} onChange={setLang} options={[{ value: "bn", label: "বাংলা" }, { value: "en", label: "English" }]} />
            </div>
            <div className="khata__sheet">
              <b>{k.head}</b>
              <table lang={lang}>
                <thead><tr>{k.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>{k.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                <tfoot><tr><td>{k.total[0]}</td><td /><td>{k.total[1]}</td></tr></tfoot>
              </table>
            </div>
            <div className="khata__msg"><p lang={lang}>{k.msg}</p><span><Icon name="send" />WhatsApp one by one, or SMS to many</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

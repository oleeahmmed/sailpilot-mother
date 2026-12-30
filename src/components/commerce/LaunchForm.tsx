"use client";

import { useState } from "react";
import { LINKS } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "") || (name.trim() ? "yourshop" : "nodipantry");

/** Name your shop: shows the free address and hands over to the real sign-up. */
export function LaunchForm() {
  const [name, setName] = useState("");
  return (
    <section className="section launch" id="launch" aria-labelledby="launchTitle">
      <div className="wrap launch__in">
        <Reveal className="head" style={{ margin: 0 }}>
          <p className="way">Open your doors</p>
          <h2 id="launchTitle">Name your shop. That is the first step</h2>
          <p className="lead">Verify your email, name the business and your store is created with a free subdomain. Load demo products if you want to look around first, and connect your own domain later.</p>
        </Reveal>
        <Reveal as="form" className="claim" delay={2} onSubmit={(e: React.FormEvent) => { e.preventDefault(); window.location.href = LINKS.createStore; }}>
          <label htmlFor="shopName">Your shop name</label>
          <input id="shopName" placeholder="Nodi Pantry" autoComplete="organization" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
          <p className="claim__url"><Icon name="lock" /><span><b>{slugOf(name)}</b>.thesailpilot.com</span></p>
          <button className="btn btn--sea" type="submit">Create your store <Icon name="arrow" /></button>
          <small>The address shown is a preview. Availability is checked when you sign up.</small>
        </Reveal>
      </div>
    </section>
  );
}

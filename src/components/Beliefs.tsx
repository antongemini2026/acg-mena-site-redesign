"use client";

import Reveal from "./Reveal";

const items = [
  {
    n: "01",
    title: <>Experience is not a channel<span className="dot">.</span> It is the strategy<span className="dot">.</span></>,
    body: "When experience leads, everything else performs better. Social gets richer. PR hits harder. The message becomes a memory. Strategy begins here.",
  },
  {
    n: "02",
    title: <>Culture is not a backdrop<span className="dot">.</span> It is the brief<span className="dot">.</span></>,
    body: "MENA is a living cultural force with its own codes, rhythms, and collective memory. That question isn't a sensitivity check — it is the creative engine.",
  },
  {
    n: "03",
    title: <>Momentum is the measure<span className="dot">.</span> Not attendance<span className="dot">.</span></>,
    body: "We measure what moved after the doors closed: conversations, behaviour, belief, community. That momentum is what we are hired to create.",
  },
];

export default function Beliefs() {
  return (
    <section id="beliefs">
      <div className="beliefs-inner">
        <div>
          <p className="ey">Our belief</p>
          <Reveal as="h2" className="bhl">
            The world doesn&apos;t need more events.<br />
            It needs more <span className="gr">moments</span> that matter.
          </Reveal>
        </div>
        <div className="bgrid">
          {items.map((item, i) => (
            <Reveal key={item.n} className="bitem" variant="fade" delay={i * 0.12}>
              <span className="bn-giant" aria-hidden="true">{item.n}</span>
              <div className="bitem-inner">
                <h3 className="bt">{item.title}</h3>
                <p className="bb">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

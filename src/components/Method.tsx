"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

const steps = [
  { n: "01", title: "Cultural Mapping", body: "We map the audience's identity, communities, and codes before a single idea is conceived. Cultural intelligence, not just research." },
  { n: "02", title: "Experience Architecture", body: "We design the emotional journey before the space. The feeling blueprint precedes every creative brief." },
  { n: "03", title: "World Building", body: "Architecture, narrative, technology, and performance as one integrated system — not separate departments." },
  { n: "04", title: "Moment Manifestation", body: "Obsessed with the detail that makes someone stop. The surprise that makes them share. Where craft becomes culture." },
  { n: "05", title: "Momentum Amplification", body: "Every experience engineered to keep moving after the doors close: earned media, social, cultural conversation." },
  { n: "06", title: "Impact Intelligence", body: "Emotional connection, behaviour change, affinity, earned reach. Not just attendance or survey scores." },
];

export default function Method() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const stepEls = gsap.utils.toArray<HTMLElement>(".mstep", stepsRef.current);
      const bars = gsap.utils.toArray<HTMLElement>(".mstep-bar", stepsRef.current);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 0.6,
          pin: true,
        },
      });

      stepEls.forEach((step, i) => {
        tl.to(bars[i], { width: "100%", ease: "none", duration: 1 }, i);
        tl.to(step, { opacity: 1, scale: 1, duration: 0.4 }, i);
        if (i < stepEls.length - 1) {
          tl.to(step, { opacity: 0.35, scale: 0.96, duration: 0.4 }, i + 0.75);
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="method" ref={sectionRef}>
      <div className="method-inner">
        <div>
          <p className="ey">How we work</p>
          <Reveal as="h2" className="s-title">The Cultural Momentum Method™</Reveal>
          <p className="s-desc">Every brief begins with a cultural question, not a logistics plan. Six stages that turn that question into momentum.</p>
        </div>
        <div className="msteps" ref={stepsRef}>
          {steps.map((s) => (
            <div className="mstep" key={s.n}>
              <div className="mstep-bar" />
              <p className="mn">{s.n}</p>
              <h3 className="mt">{s.title}</h3>
              <p className="mb">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

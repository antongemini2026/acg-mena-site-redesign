"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { withBase } from "@/lib/basePath";

const cases = [
  {
    n: "01",
    category: "Amman Coffee Festival",
    title: <>Jordan had no cultural home for specialty coffee<span className="dot">.</span> We built one<span className="dot">.</span></>,
    body: "A festival we conceived, own, and operate entirely — not a client brief, but a cultural platform built from conviction. Since 2019, running every year through everything.",
    tags: ["Owned IP", "Cultural Platform", "Community", "Annual Programme"],
    photo: "/images/case-amman-coffee.jpg",
    label: "What moved",
    quote: "“The festival didn’t just attract coffee lovers. It created a category.”",
    note: "Not because of marketing spend. Because it means something. That is the definition of cultural momentum — and proof of the rarest capability: originating cultural value, not just producing it.",
    pos: "bl",
  },
  {
    n: "02",
    category: "Saudi Culture Week, Athens",
    title: <>How a nation presents itself to the world is not a logistics problem<span className="dot">.</span> It is a design problem<span className="dot">.</span></>,
    body: "Every spatial decision is simultaneously cultural diplomacy and brand of nation. ACG MENA was trusted to design and deliver that statement in Athens.",
    tags: ["Cultural Diplomacy", "Nation Branding", "Government"],
    photo: "/images/case-saudi-athens.jpg",
    label: "What the experience achieved",
    quote: "“Culturally specific without being exclusive. Completely Saudi. Completely accessible.”",
    note: "Cultural intelligence is not about compromise — it is about finding the frequencies that resonate across boundaries. When a nation's culture is the product, the experience must be designed with equal care.",
    pos: "tr",
  },
  {
    n: "03",
    category: "Coldplay",
    title: <>The world&apos;s biggest band<span className="dot">.</span> Our production<span className="dot">.</span> Zero margin for error<span className="dot">.</span></>,
    body: "Delivering Coldplay in MENA means matching the standard audiences who've seen them in Wembley, São Paulo, and Tokyo will compare against. Not similar. Equal.",
    tags: ["Live Concert", "Arena Production", "Technical"],
    photo: "/images/case-coldplay.jpg",
    label: "What this proves",
    quote: "“Everything is witnessed. Everything is remembered. Nothing can be quietly fixed the next day.”",
    note: "Coldplay, Andrea Bocelli, Yanni, Tom Jones, Black Coffee, the HRH Crown Prince Wedding — proof of delivery at the level where the stakes are absolute.",
    pos: "br",
  },
];

const portfolio = [
  { name: "Amman Coffee Festival", note: "Owned IP · Jordan", photo: "/images/port-amman-coffee.jpg" },
  { name: "Coldplay", note: "Live Production · MENA", photo: "/images/port-coldplay.jpg" },
  { name: "Andrea Bocelli", note: "Orchestral Concert · MENA", photo: "/images/port-bocelli.jpg" },
  { name: "Black Coffee", note: "Immersive Experience · MENA", photo: "/images/port-black-coffee.jpg" },
  { name: "Yanni", note: "Live Performance · MENA", photo: "/images/port-yanni.jpg" },
  { name: "Tom Jones", note: "Live Concert · MENA", photo: "/images/port-tom-jones.jpg" },
  { name: "HRH Crown Prince Wedding", note: "Ceremonial · Jordan", photo: "/images/port-royal-wedding.jpg" },
  { name: "MENA Climate Week KSA", note: "Purpose Experience · KSA", photo: "/images/port-climate-week.jpg" },
  { name: "COP 16 Greening Arabia", note: "Climate Experience · KSA", photo: "/images/port-cop16.jpg" },
  { name: "Saudi Culture Week Athens", note: "Nation Branding · Greece", photo: "/images/port-saudi-athens.jpg" },
  { name: "Nike", note: "Brand Activation · MENA", photo: "/images/port-nike.jpg" },
  { name: "Jacquemus London", note: "Luxury Brand Moment · UK", photo: "/images/port-jacquemus.jpg" },
];

function handleTiltMove(e: React.MouseEvent<HTMLDivElement>) {
  const photo = e.currentTarget.querySelector<HTMLElement>(".port-photo");
  if (!photo) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  photo.style.transform = `scale(1.1) perspective(600px) rotateX(${py * -8}deg) rotateY(${px * 8}deg)`;
}

function handleTiltLeave(e: React.MouseEvent<HTMLDivElement>) {
  const photo = e.currentTarget.querySelector<HTMLElement>(".port-photo");
  if (photo) photo.style.transform = "";
}

export default function Work() {
  const casesRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cs-parallax", casesRef.current).forEach((layer) => {
        gsap.to(layer, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: layer.closest(".cs"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      ScrollTrigger.batch(gsap.utils.toArray<HTMLElement>(".port-item", portfolioRef.current), {
        start: "top 90%",
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power2.out" }),
        once: true,
      });
    }, casesRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work">
      <div className="work-inner">
        <div>
          <p className="ey">Our work</p>
          <Reveal as="h2" className="s-title">
            Three case studies<span className="dot">.</span> Three kinds of proof<span className="dot">.</span>
          </Reveal>
          <p className="s-desc">Work that leads, not illustrates. Each chosen because it demonstrates a different dimension of what ACG MENA creates.</p>
        </div>

        <div className="cases" ref={casesRef}>
          {cases.map((c) => (
            <Reveal as="article" key={c.n} className={`cs pos-${c.pos}`} variant="fade">
              <div className="cs-photo-wrap">
                <div className="cs-parallax">
                  <Image src={withBase(c.photo)} alt={c.category} fill sizes="100vw" className="cs-photo" />
                </div>
                <div className="cs-ov" />
              </div>
              <span className="cs-num" aria-hidden="true">{c.n}</span>
              <div className="cs-panel">
                <p className="csc">{c.category}</p>
                <h3 className="cst">{c.title}</h3>
                <p className="csx">{c.body}</p>
                <div className="cstags">
                  {c.tags.map((tag) => (
                    <span key={tag} className="cstag">{tag}</span>
                  ))}
                </div>
                <div className="cs-quote">
                  <p className="cs-rl">{c.label}</p>
                  <div className="cs-bar" />
                  <p className="cs-q">{c.quote}</p>
                  <p className="cs-d">{c.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="port-wrap" ref={portfolioRef}>
        <div className="port-hd">
          <h3 className="port-title">Further work<span className="dot">.</span></h3>
          <p className="port-sub">A selection from a broader portfolio</p>
        </div>
        <div className="port-grid">
          {portfolio.map((p) => (
            <div
              className="port-item"
              key={p.name}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
            >
              <Image src={withBase(p.photo)} alt={p.name} fill sizes="25vw" className="port-photo" />
              <div className="port-overlay" />
              <div className="port-label">
                <p className="port-name">{p.name}</p>
                <p className="port-note">{p.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

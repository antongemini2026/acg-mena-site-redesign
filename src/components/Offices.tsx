"use client";

import Reveal from "./Reveal";

const offices = [
  { city: "Amman", note: "Regional Headquarters · Jordan" },
  { city: "Riyadh", note: "Saudi Arabia · Vision 2030 epicentre" },
  { city: "Abu Dhabi", note: "UAE · Cultural & corporate hub" },
  { city: "Amsterdam", note: "Europe · International gateway" },
  { city: "Baghdad", note: "Iraq · Frontier market" },
];

export default function Offices() {
  return (
    <section id="offices">
      <div className="offices-inner">
        <div>
          <p className="ey dk">Our presence</p>
          <Reveal as="h2" className="s-title">MENA-rooted<span className="dot">.</span><br />Globally fluent<span className="dot">.</span></Reveal>
        </div>
        <div className="off-layout">
          <Reveal variant="fade" delay={0.1}>
            <div className="off-desc">
              <p>Five strategic offices at the intersection of MENA&apos;s most significant cultural and economic growth stories — backed by global delivery capability and a partner network that extends our reach without compromising quality.</p>
              <p>We are not a global agency with a local office. We are a MENA-native agency with global reach — and that distinction is the only one that matters.</p>
            </div>
            <div className="partners">
              <p className="pl">Strategic partners</p>
              <div className="pi"><strong>Design Ideas Studio</strong> — Architectural &amp; spatial design excellence</div>
              <div className="pi"><strong>Triad AV Solutions</strong> — Technical production &amp; AV systems</div>
            </div>
          </Reveal>
          <Reveal className="offices-list" variant="fade" delay={0.2}>
            {offices.map((office) => (
              <div className="oi" key={office.city}>
                <span className="ocity">{office.city}</span>
                <span className="onote">{office.note}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

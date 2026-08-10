"use client";

import Reveal from "./Reveal";

export default function Close() {
  return (
    <section id="close">
      <div style={{ position: "relative", zIndex: 1 }}>
        <Reveal as="h2" className="close-hl">
          Let&apos;s build<br />something<br />that lasts
          <span style={{ color: "rgba(255,255,255,.45)" }}>.</span>
        </Reveal>
        <Reveal as="p" className="close-sub" variant="fade" delay={0.5}>
          Not just an event. Not just a campaign. A cultural moment that moves people, leaves an imprint, and creates momentum that outlasts the experience itself.
        </Reveal>
      </div>
      <Reveal className="close-card" variant="fade" delay={0.15}>
        <div className="cc-logo">
          <span className="acg">ACG</span>
          <span className="pipe">|</span>
          <span className="mena">MENA</span>
        </div>
        <p className="cc-lbl">Get in touch</p>
        <div className="crow"><span className="clbl">Email</span><a href="mailto:info@acgmena.com" className="clink">info@acgmena.com</a></div>
        <div className="crow"><span className="clbl">Website</span><a href="http://www.acgmena.com" className="clink">www.acgmena.com</a></div>
        <div className="crow"><span className="clbl">Jordan</span><span className="cval">+962 795 544 669</span></div>
        <div className="crow"><span className="clbl">Saudi Arabia</span><span className="cval">+966 549 818 426</span></div>
        <div className="crow"><span className="clbl">UAE</span><span className="cval">+971 502 537 723</span></div>
      </Reveal>
    </section>
  );
}

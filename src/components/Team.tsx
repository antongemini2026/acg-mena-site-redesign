"use client";

import Reveal from "./Reveal";

const accents = ["", "ink", "dk", "ink", "dk", ""] as const;

const team = [
  { name: "Anton Bakrejian", role: "Founder", proof: "The architect of ACG MENA's cultural vision. Built the Amman Coffee Festival from an idea into Jordan's defining specialty coffee platform. Leads strategy and client vision." },
  { name: "Linda Gordon", role: "Head of Projects", proof: "Delivered the London Olympics, the FIFA World Cup, and Dubai Expo. No project scale exceeds her reference points — and no complexity she hasn't navigated at the highest level." },
  { name: "Racha Tarazi", role: "Chief Creative", proof: "Led projects in New York, Paris, London, Amsterdam, and Dubai. Designs interdisciplinary environments where architecture, narrative, and technology converge into a single experience." },
  { name: "Patrick Schot", role: "Head of Technology", proof: "Delivered complex interdisciplinary projects for Shell, BMW, and Nike globally. Leads the operational architecture behind ACG's most technically demanding productions." },
  { name: "Amjad Marrar", role: "Director of Technology", proof: "Leads 100+ in-house technical experts. Has delivered concerts, exhibitions, and spectacles where technical failure is not an option — and hasn't had one." },
  { name: "Rania Tarazi", role: "Chief Architect", proof: "20+ years of award-winning architectural and interior design. Designs spaces that function as experiences — where every spatial decision carries emotional weight." },
];

export default function Team() {
  return (
    <section id="team">
      <div className="team-inner">
        <div className="team-intro">
          <div>
            <p className="ey dk">The people behind the moments</p>
            <Reveal as="h2" className="team-hl">Not a roster<span className="dot">.</span><br />A record<span className="dot">.</span></Reveal>
          </div>
          <Reveal as="p" className="team-desc" variant="fade" delay={0.12}>
            Not by their title. By what they have proven they can do.
          </Reveal>
        </div>
        <div className="team-list">
          {team.map((member, i) => {
            const accent = accents[i];
            return (
              <Reveal
                key={member.name}
                className={`trow${i % 2 ? " right" : ""}`}
                variant="fade"
                delay={(i % 3) * 0.08}
              >
                <h3 className="tname">{member.name}</h3>
                <div className="tmeta">
                  <p className={`trole${accent ? ` ${accent}` : ""}`}>{member.role}</p>
                  <p className="tproof">{member.proof}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { withBase } from "@/lib/basePath";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero">
      <div className="hero-left">
        <motion.h1
          className="hero-wm"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
        >
          ACG<br />MENA
        </motion.h1>
        <div className="hero-rule" />
        <p className="hero-yr">2 0 2 6</p>
      </div>
      <div className="hero-right">
        <div className="hero-bg" style={{ overflow: "hidden" }}>
          <div ref={bgRef} style={{ position: "absolute", inset: 0 }}>
            <Image
              src={withBase("/images/hero-bg.jpg")}
              alt=""
              fill
              sizes="62vw"
              style={{ objectFit: "cover" }}
              preload
            />
          </div>
        </div>
        <div className="hero-content">
          <motion.p
            className="hero-hl"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.45 }}
          >
            We Manifest<br />Culture<span className="dot">.</span>
          </motion.p>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            A cultural experience agency — designing, building and delivering experiences, campaigns and brand moments that move people, shape behaviour, and leave an imprint that outlasts the moment.
          </motion.p>
        </div>
        <div className="hero-sc">Scroll to explore</div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const tags = {
  div: motion.div,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  article: motion.article,
};

const variants = {
  wipe: {
    initial: { clipPath: "inset(0 0 0 100%)" },
    show: { clipPath: "inset(0 0 0 0%)" },
    duration: 0.9,
  },
  fade: {
    initial: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
    duration: 0.7,
  },
};

export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  variant = "wipe",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof typeof tags;
  variant?: keyof typeof variants;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const MotionTag = tags[as];
  const v = variants[variant];

  return (
    <MotionTag
      // @ts-expect-error ref type varies by tag
      ref={ref}
      className={className}
      initial={v.initial}
      animate={inView ? v.show : v.initial}
      transition={{ duration: v.duration, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </MotionTag>
  );
}

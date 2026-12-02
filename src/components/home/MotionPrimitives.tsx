"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Top viewport neon scroll progress bar powered by Framer Motion useScroll + spring physics.
 */
export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-brand origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(0,198,255,0.65)]"
      style={{ scaleX }}
    />
  );
}

/**
 * 3D perspective hover card with cursor-following radial brand spotlight.
 */
export function MagneticSpotlightCard({
  children,
  className,
  spotlightColor = "rgba(0, 198, 255, 0.14)",
  tiltStrength = 5,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltStrength?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const px = useMotionValue(-200);
  const py = useMotionValue(-200);

  const springConfig = { stiffness: 260, damping: 24 };
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-tiltStrength, tiltStrength]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [tiltStrength, -tiltStrength]),
    springConfig
  );

  const backgroundGlow = useMotionTemplate`radial-gradient(380px circle at ${px}px ${py}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    px.set(-300);
    py.set(-300);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative overflow-hidden transition-shadow duration-300",
          className
        )}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: backgroundGlow }}
        />
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Kinetic rotating capability pill/word switcher using spring + AnimatePresence.
 */
export function KineticWordCycle({
  words,
  intervalMs = 2600,
  className,
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span className={cn("inline-flex relative overflow-hidden align-bottom", className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block bg-gradient-brand bg-clip-text text-transparent"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Scroll-triggered smooth metric number counter.
 */
export function AnimatedMetricValue({
  prefix = "",
  target,
  suffix = "",
  decimals = 0,
}: {
  prefix?: string;
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState<string>(target.toFixed(decimals));

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      // easeOutExpo
      const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
      const val = target * eased;
      setDisplay(val.toFixed(decimals));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

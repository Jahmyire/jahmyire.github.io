"use client";
import { useEffect, useRef, useState } from "react";

type Star = {
  size: string;
  left: string;
  top: string;
  delay: string;
  duration: string;
};

// Seeded PRNG so server and client render identical stars (no hydration mismatch).
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateStars(count: number): Star[] {
  const rand = mulberry32(1337);
  return Array.from({ length: count }, () => ({
    size: (rand() * 1.6 + 0.6).toFixed(2) + "px",
    left: (rand() * 100).toFixed(2) + "%",
    top: (rand() * 100).toFixed(2) + "%",
    delay: (rand() * 6).toFixed(2) + "s",
    duration: (rand() * 4 + 3).toFixed(2) + "s",
  }));
}

export default function Starfield({ count = 90 }: { count?: number }) {
  const [stars] = useState(() => generateStars(count));
  const fieldRef = useRef<HTMLDivElement>(null);

  // Shooting stars: spawn one every 2.5–7s in the upper-left area, streaking down-right.
  useEffect(() => {
    const field = fieldRef.current;
    if (!field || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };

    const spawn = () => {
      const meteor = document.createElement("div");
      meteor.className = "shooting-star";
      const angle = Math.random() * 18 + 24; // 24°–42° downward tilt
      const dist = Math.random() * 260 + 320; // travel distance in px
      const dur = Math.random() * 0.7 + 0.9; // 0.9–1.6s per streak
      const rad = (angle * Math.PI) / 180;
      meteor.style.left = (Math.random() * 55 + 5).toFixed(2) + "%";
      meteor.style.top = (Math.random() * 35).toFixed(2) + "%";
      meteor.style.animationDuration = dur.toFixed(2) + "s";
      meteor.style.setProperty("--rot", angle.toFixed(1) + "deg");
      meteor.style.setProperty("--sx", Math.round(dist * Math.cos(rad)) + "px");
      meteor.style.setProperty("--sy", Math.round(dist * Math.sin(rad)) + "px");
      field.appendChild(meteor);
      later(() => meteor.remove(), dur * 1000 + 150);
    };

    const loop = () => {
      spawn();
      later(loop, Math.random() * 4500 + 2500); // next one in 2.5–7s
    };
    later(loop, 1400);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      field.querySelectorAll(".shooting-star").forEach((el) => el.remove());
    };
  }, []);

  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            width: s.size,
            height: s.size,
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}

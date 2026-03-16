"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "philosophy", label: "P" },
  { id: "work", label: "W" },
  { id: "team", label: "T" },
  { id: "contact", label: "C" },
];

export default function ScrollIndicator() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top 40%",
        end: "bottom 40%",
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    });

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleY(${self.progress})`;
        }
      },
    });

    // Fade in on scroll
    gsap.fromTo(
      trackRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        scrollTrigger: {
          trigger: document.body,
          start: "100px top",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={trackRef}
      className="fixed right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-0 opacity-0"
    >
      {/* Progress track */}
      <div className="relative flex flex-col items-center">
        {/* Background line */}
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border" />

        {/* Filled progress */}
        <div
          ref={progressRef}
          className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 origin-top"
          style={{
            background: "#B80303",
            transform: "scaleY(0)",
          }}
        />

        {/* Section dots */}
        {sections.map(({ id, label }, i) => {
          const isActive = activeSection === id;

          return (
            <button
              key={id}
              onClick={() => handleClick(id)}
              className="relative z-10 flex items-center justify-center"
              aria-label={`Navigate to ${id}`}
              style={{
                width: 24,
                height: 24,
                marginTop: i === 0 ? 0 : 28,
              }}
            >
              {/* Dot */}
              <span
                className="rounded-full transition-all duration-300"
                style={{
                  width: isActive ? 8 : 4,
                  height: isActive ? 8 : 4,
                  background: isActive ? "#B80303" : "#D4D4D8",
                  boxShadow: isActive ? "0 0 8px rgba(184,3,3,0.3)" : "none",
                }}
              />

              {/* Label */}
              <span
                className="absolute right-full mr-3 text-[10px] font-light uppercase tracking-widest transition-all duration-200"
                style={{
                  color: isActive ? "#B80303" : "#A1A1AA",
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(4px)",
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

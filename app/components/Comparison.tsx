"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

const leftItems = [
  "Generic templates",
  "Slow turnaround",
  "Cookie-cutter branding",
  "No strategy, just delivery",
];

const rightItems = [
  "Bespoke design systems",
  "Rapid iteration cycles",
  "Identity that commands attention",
  "Strategy-first, results always",
];

export default function Comparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(10, Math.min(90, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const onPointerDown = useCallback(() => {
    isDragging.current = true;
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      updateSlider(e.clientX);
    },
    [updateSlider]
  );

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        }
      );

      gsap.fromTo(
        sliderRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sliderRef.current, start: "top 85%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-32 bg-background">
      <div className="mx-auto max-w-6xl">
        <div ref={headingRef} className="mb-16 opacity-0">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.4em] text-accent">
            The Difference
          </p>
          <h2 className="font-heading text-4xl font-light tracking-tight text-foreground md:text-6xl">
            Normal agencies
            <br />
            <span className="italic text-muted">vs. Parasyapeedya.</span>
          </h2>
        </div>

        {/* Comparison slider */}
        <div
          ref={sliderRef}
          className="opacity-0"
        >
          <div
            ref={containerRef}
            className="relative select-none overflow-hidden border border-border"
            style={{ height: 480 }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {/* Left side — normal agencies */}
            <div
              className="absolute inset-0 flex flex-col justify-center bg-card px-8 md:px-16"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Badge variant="outline" className="mb-6 w-fit text-muted">
                Normal Agencies
              </Badge>
              <div className="space-y-6">
                {leftItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-border text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-base font-light text-muted md:text-lg">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-10 font-heading text-2xl font-light text-foreground/30 md:text-4xl">
                Ordinary output.
              </p>
            </div>

            {/* Right side — Parasyapeedya */}
            <div
              className="absolute inset-0 flex flex-col justify-center bg-[#0A0A0A] px-8 md:px-16"
              style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
            >
              <Badge className="mb-6 w-fit bg-accent text-white border-transparent">
                Parasyapeedya
              </Badge>
              <div className="space-y-6">
                {rightItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-xs text-white/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-body text-base font-light text-white/80 md:text-lg">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-10 font-heading text-2xl font-light text-white md:text-4xl">
                Extraordinary results.
              </p>
            </div>

            {/* Slider handle */}
            <div
              className="absolute top-0 bottom-0 z-10 flex items-center"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              <div className="h-full w-px bg-accent" />
              <div
                className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-accent bg-background"
                style={{ cursor: "ew-resize" }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 8H12M4 8L6 6M4 8L6 10M12 8L10 6M12 8L10 10"
                    stroke="#B80303"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs font-light tracking-widest uppercase text-muted">
            Drag to compare
          </p>
        </div>
      </div>
    </section>
  );
}

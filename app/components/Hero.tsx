"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundPaths } from "@/components/ui/background-paths";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    [line1Ref, line2Ref, line3Ref].forEach((ref, i) => {
      tl.fromTo(
        ref.current,
        { y: 120, opacity: 0, skewY: 3 },
        {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 1,
          ease: "power4.out",
        },
        0.15 * i
      );
    });

    tl.fromTo(
      subRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      0.6
    );

    tl.fromTo(
      dividerRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1, ease: "power3.inOut" },
      0.8
    );

    gsap.to(sectionRef.current, {
      yPercent: -15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center px-6 bg-white"
    >
      {/* Animated background paths */}
      <BackgroundPaths/>

      <div className="relative z-10 max-w-6xl text-center">
        <div className="overflow-hidden">
          <div ref={line1Ref} className="opacity-0">
            <h1 className="font-heading text-[clamp(2.5rem,8vw,8rem)] font-light leading-[0.95] tracking-[-0.03em] text-foreground">
              We craft digital
            </h1>
          </div>
        </div>
        <div className="overflow-hidden">
          <div ref={line2Ref} className="opacity-0">
            <h1 className="font-heading text-[clamp(2.5rem,8vw,8rem)] font-light leading-[0.95] tracking-[-0.03em] text-foreground">
              experiences that
            </h1>
          </div>
        </div>
        <div className="overflow-hidden">
          <div ref={line3Ref} className="opacity-0">
            <h1 className="font-heading text-[clamp(2.5rem,8vw,8rem)] font-light italic leading-[0.95] tracking-[-0.03em] text-accent">
              move people.
            </h1>
          </div>
        </div>
      </div>

      <p
        ref={subRef}
        className="relative z-10 mt-10 max-w-md text-center text-base font-light leading-relaxed text-muted opacity-0 md:text-lg"
      >
        Design, development &amp; strategy for brands that refuse to blend in.
      </p>

      <div
        ref={dividerRef}
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-border"
      />
    </section>
  );
}

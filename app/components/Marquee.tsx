"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  "PARASYAPEEDYA",
  "DESIGN",
  "DEVELOPMENT",
  "STRATEGY",
  "BRANDING",
  "PARASYAPEEDYA",
  "DESIGN",
  "DEVELOPMENT",
  "STRATEGY",
  "BRANDING",
];

export default function Marquee() {
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl1 = gsap.to(track1Ref.current, {
      xPercent: -50,
      duration: 30,
      ease: "none",
      repeat: -1,
    });

    const tl2 = gsap.to(track2Ref.current, {
      xPercent: 50,
      duration: 35,
      ease: "none",
      repeat: -1,
    });

    ScrollTrigger.create({
      trigger: track1Ref.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity()) / 1000;
        const speed = Math.min(velocity, 3);
        gsap.to([tl1, tl2], {
          timeScale: 1 + speed,
          duration: 0.3,
        });
      },
    });

    return () => {
      tl1.kill();
      tl2.kill();
    };
  }, []);

  return (
    <section className="overflow-hidden border-y border-border py-12">
      <div className="mb-4 flex whitespace-nowrap" ref={track1Ref}>
        {items.map((item, i) => (
          <span
            key={`t1-${i}`}
            className="mx-4 font-heading text-[clamp(2rem,5vw,5rem)] font-extralight leading-none tracking-tight text-foreground/[0.08]"
          >
            {item}
            <span className="mx-6 inline-block font-light text-accent/30">+</span>
          </span>
        ))}
      </div>

      <div className="flex -translate-x-1/2 whitespace-nowrap" ref={track2Ref}>
        {items.map((item, i) => (
          <span
            key={`t2-${i}`}
            className="mx-4 font-heading text-[clamp(2rem,5vw,5rem)] font-extralight italic leading-none tracking-tight text-foreground/[0.08]"
          >
            {item}
            <span className="mx-6 inline-block font-light text-accent/30">+</span>
          </span>
        ))}
      </div>
    </section>
  );
}

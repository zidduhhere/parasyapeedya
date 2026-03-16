"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wordsRef.current) return;

      const text = wordsRef.current.textContent || "";
      wordsRef.current.innerHTML = text
        .split(" ")
        .map((word) => `<span class="inline-block opacity-[0.12] transition-none">${word}</span>`)
        .join(" ");

      const words = wordsRef.current.querySelectorAll("span");

      gsap.to(words, {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative flex min-h-screen items-center px-6 py-40"
    >
      <div className="mx-auto max-w-4xl">
        <p className="mb-8 text-xs font-light uppercase tracking-[0.4em] text-accent">
          Our Philosophy
        </p>
        <p
          ref={wordsRef}
          className="font-heading text-3xl font-light leading-[1.5] tracking-tight text-foreground md:text-5xl md:leading-[1.4]"
        >
          We believe great design is not decoration — it is a statement. Every pixel, every interaction, every transition carries intent. We don&apos;t follow trends. We set them. Bold by design. Built to last.
        </p>
      </div>
    </section>
  );
}

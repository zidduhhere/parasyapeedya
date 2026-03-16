"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: "Aleena Jaison",
    role: "Founder & Creative Director",
    initial: "A",
  },
  {
    name: "Member Two",
    role: "Lead Developer",
    initial: "M",
  },
  {
    name: "Member Three",
    role: "Brand Strategist",
    initial: "M",
  },
  {
    name: "Member Four",
    role: "UI/UX Designer",
    initial: "M",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // 3D tilt handler
  const handleCardMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, cardEl: HTMLDivElement | null) => {
      if (!cardEl) return;
      const rect = cardEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const inner = cardEl.querySelector<HTMLDivElement>("[data-tilt-inner]");
      if (inner) {
        inner.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      }
    },
    []
  );

  const handleCardLeave = useCallback((cardEl: HTMLDivElement | null) => {
    if (!cardEl) return;
    const inner = cardEl.querySelector<HTMLDivElement>("[data-tilt-inner]");
    if (inner) {
      inner.style.transform = "rotateY(0deg) rotateX(0deg)";
    }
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

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="team" className="px-6 py-32 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl">
        <div ref={headingRef} className="mb-20 opacity-0">
          <p className="mb-4 text-xs font-light uppercase tracking-[0.4em] text-accent">
            The Team
          </p>
          <h2 className="font-heading text-4xl font-light tracking-tight text-foreground md:text-6xl">
            Small crew.
            <br />
            <span className="italic text-muted">Big ambitions.</span>
          </h2>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <div
              key={member.name}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="perspective-card group bg-background opacity-0"
              onMouseMove={(e) => handleCardMove(e, cardsRef.current[i])}
              onMouseLeave={() => handleCardLeave(cardsRef.current[i])}
            >
              <div data-tilt-inner className="transition-transform duration-150 ease-out">
                {/* Photo placeholder */}
                <div className="relative flex h-80 items-center justify-center overflow-hidden bg-card">
                  <span className="font-heading text-8xl font-extralight text-foreground/[0.06] transition-all duration-500 select-none group-hover:text-accent/15 group-hover:scale-110">
                    {member.initial}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-400 group-hover:scale-x-100" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-base font-normal text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-light tracking-wide text-muted">
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


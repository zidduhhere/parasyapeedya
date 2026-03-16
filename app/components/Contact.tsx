"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        emailRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: emailRef.current, start: "top 85%" },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: lineRef.current, start: "top 90%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="px-6 py-40">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-6 text-xs font-light uppercase tracking-[0.4em] text-accent">
          Get in Touch
        </p>

        <div ref={headingRef} className="opacity-0">
          <h2 className="font-heading text-4xl font-light tracking-tight text-foreground md:text-7xl">
            Have a project
            <br />
            in mind?
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base font-light leading-relaxed text-muted md:text-lg">
            We&apos;d love to hear about it. Let&apos;s create something
            extraordinary together.
          </p>
        </div>

        <div className="mt-16">
          <a
            ref={emailRef}
            href="mailto:hello@parasyapeedya.com"
            data-cursor="Email"
            className="group inline-block opacity-0"
          >
            <span className="font-heading text-2xl font-light tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-5xl">
              hello@parasyapeedya.com
            </span>
          </a>
        </div>

        <div
          ref={lineRef}
          className="mx-auto mt-20 h-px max-w-xs origin-center bg-border"
        />
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    const text = cursorTextRef.current;
    if (!cursor || !dot || !text) return;

    // Hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      cursor.style.display = "none";
      dot.style.display = "none";
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      const label = target.closest("[data-cursor]")?.getAttribute("data-cursor");

      gsap.to(cursor, {
        width: label ? 100 : 60,
        height: label ? 100 : 60,
        opacity: 1,
        duration: 0.3,
      });
      gsap.to(dot, { opacity: 0, duration: 0.2 });

      if (label && text) {
        text.textContent = label;
        gsap.to(text, { opacity: 1, duration: 0.2 });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { width: 40, height: 40, opacity: 0.5, duration: 0.3 });
      gsap.to(dot, { opacity: 1, duration: 0.2 });
      if (text) {
        gsap.to(text, { opacity: 0, duration: 0.15 });
      }
    };

    // Magnetic effect
    const handleMagnetic = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-magnetic]") as HTMLElement;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(target, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMagneticLeave = (e: Event) => {
      const target = (e.target as HTMLElement).closest("[data-magnetic]") as HTMLElement;
      if (!target) return;
      gsap.to(target, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousemove", handleMagnetic);

    const interactives = document.querySelectorAll("a, button, [data-cursor], [data-magnetic]");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
      el.addEventListener("mouseleave", handleMagneticLeave);
    });

    // Re-observe for dynamically added elements
    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll("a, button, [data-cursor], [data-magnetic]");
      newInteractives.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
        el.addEventListener("mouseleave", handleMagneticLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousemove", handleMagnetic);
      observer.disconnect();
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
        el.removeEventListener("mouseleave", handleMagneticLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border border-foreground/20 opacity-50"
        style={{
          width: 40,
          height: 40,
          transform: "translate(-50%, -50%)",
        }}
      >
        <span
          ref={cursorTextRef}
          className="text-xs font-light uppercase tracking-wider text-foreground opacity-0"
        />
      </div>
      <div
        ref={cursorDotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-foreground"
        style={{
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  );
}

"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

const navItems = [
  { id: "philosophy", label: "Philosophy", num: "01" },
  { id: "work", label: "Work", num: "02" },
  { id: "team", label: "Team", num: "03" },
  { id: "contact", label: "Contact", num: "04" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hoverBurger, setHoverBurger] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);

  // Character-stagger hover for nav links
  const handleLinkHover = (el: HTMLElement) => {
    const text = el.querySelector<HTMLSpanElement>('[data-link-text]');
    if (!text) return;
    const original = text.dataset.original || text.textContent || '';
    text.dataset.original = original;
    text.innerHTML = original
      .split('')
      .map((ch) => `<span class="inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`)
      .join('');
    const chars = text.querySelectorAll('span');
    gsap.fromTo(
      chars,
      { y: 0 },
      { y: -4, stagger: { each: 0.02, from: 'start' }, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }
    );
  };

  const handleLinkLeave = (el: HTMLElement) => {
    const text = el.querySelector<HTMLSpanElement>('[data-link-text]');
    if (!text || !text.dataset.original) return;
    text.textContent = text.dataset.original;
  };

  const openDrawer = useCallback(() => {
    setOpen(true);
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline();

    // Drawer slides in
    tl.fromTo(
      drawerRef.current,
      { yPercent: -100 },
      { yPercent: 0, duration: 0.6, ease: "power3.out" }
    );

    // Set initial state explicitly
    gsap.set(linksRef.current.filter(Boolean), { y: 80, opacity: 0, skewY: 4 });
    gsap.set(footerRef.current, { y: 20, opacity: 0 });

    // Links stagger in
    tl.to(
      linksRef.current.filter(Boolean),
      {
        y: 0,
        opacity: 1,
        skewY: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
      },
      "-=0.3"
    );

    // Footer fades in
    tl.to(
      footerRef.current,
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
      "-=0.2"
    );
  }, []);

  const closeDrawer = useCallback(() => {
    gsap.to(drawerRef.current, {
      yPercent: -100,
      duration: 0.5,
      ease: "power3.in",
      onComplete: () => {
        setOpen(false);
        document.body.style.overflow = "";
      },
    });
  }, []);

  const handleNavClick = (id: string) => {
    closeDrawer();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  // Close on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) closeDrawer();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, closeDrawer]);

  return (
    <>
      {/* Fixed top bar — Logo left, hamburger right */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6">
        {/* Logo */}
        <a href="#" className="relative z-50 flex items-center">
          <svg
            id="navbar-logo"
            width="32"
            height="32"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="100" height="100" rx="50" fill="#B80303" />
            <line x1="36" y1="32" x2="36" y2="67.2" stroke="white" strokeWidth="8" strokeLinecap="round" />
            <line x1="49" y1="43" x2="68" y2="43" stroke="white" strokeWidth="8" strokeLinecap="round" />
            <path d="M46.4 31.8598C54.4 31.6 68.8 30.4198 68.8 42.2598C68.8 54.0998 53.2 53.2 46.6298 55.0598" stroke="white" strokeWidth="8" strokeLinecap="round" />
          </svg>
        </a>

        {/* Hamburger — 2 lines with breathing hover */}
        <button
          onClick={() => (open ? closeDrawer() : openDrawer())}
          onMouseEnter={() => setHoverBurger(true)}
          onMouseLeave={() => setHoverBurger(false)}
          className="relative z-50 flex flex-col items-end justify-center gap-[6px] transition-all duration-200"
          aria-label="Toggle menu"
          style={{ width: 32, height: 32 }}
        >
          <span
            className="block hamburger-line"
            style={{
              width: open ? 18 : hoverBurger ? 26 : 22,
              height: 2.5,
              borderRadius: 1,
              background: open ? "white" : "#0A0A0A",
              transform: open ? "translateY(4.25px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block hamburger-line"
            style={{
              width: open ? 18 : hoverBurger ? 14 : 16,
              height: 2.5,
              borderRadius: 1,
              background: open ? "white" : "#0A0A0A",
              transform: open ? "translateY(-4.25px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Fullscreen drawer */}
      {open && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-hidden"
          style={{ background: "#B80303" }}
        >
          {/* Nav links */}
          <div className="flex flex-1 flex-col justify-center px-10 md:px-20">
            {navItems.map(({ id, label, num }, i) => (
              <div key={id} className="overflow-hidden border-b border-white/15">
                <a
                  ref={(el) => { linksRef.current[i] = el; }}
                  onClick={() => handleNavClick(id)}
                  onMouseEnter={(e) => handleLinkHover(e.currentTarget)}
                  onMouseLeave={(e) => handleLinkLeave(e.currentTarget)}
                  className="group flex items-end gap-6 py-6 md:py-8"
                  style={{ cursor: "none" }}
                >
                  <span className="font-body text-sm font-light text-white/40 md:text-base">
                    {num}
                  </span>
                  <span
                    data-link-text
                    className="font-heading text-5xl font-light uppercase tracking-tight text-white md:text-8xl lg:text-9xl"
                  >
                    {label}
                  </span>
                </a>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            ref={footerRef}
            className="flex items-center justify-between px-10 pb-8 md:px-20"
          >
            <span className="font-body text-xs font-light tracking-widest uppercase text-white/40">
              &copy; 2026 Parasyapeedya
            </span>
            <a
              onClick={() => handleNavClick("contact")}
              className="font-body text-sm font-light text-white/70 transition-colors duration-200 hover:text-white"
              style={{ cursor: "none" }}
            >
              hello@parasyapeedya.com
            </a>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useCallback } from "react";
import { animate, createTimeline, stagger } from "animejs";

export interface ProjectData {
  title: string;
  category: string;
  year: string;
  description: string;
  gradient: string;
  heroImage?: string;
  role: string;
  client: string;
  gallery: {
    type: "full" | "side-by-side" | "text";
    image?: string;
    images?: string[];
    text?: string;
    caption?: string;
    gradient?: string;
  }[];
}

interface ProjectDetailProps {
  project: ProjectData;
  nextProject?: ProjectData;
  onClose: () => void;
  onNavigateNext?: () => void;
}

export default function ProjectDetail({
  project,
  nextProject,
  onClose,
  onNavigateNext,
}: ProjectDetailProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const infoCardRef = useRef<HTMLDivElement>(null);
  const galleryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nextSectionRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const revealedSet = useRef(new Set<HTMLElement>());

  /* ── Entrance animation ── */
  const animateIn = useCallback(() => {
    const tl = createTimeline({
      defaults: { ease: "outQuart" },
    });

    // Overlay slides up from bottom
    tl.add(overlayRef.current!, {
      translateY: ["100%", "0%"],
      duration: 800,
      ease: "inOutQuart",
    });

    // Hero background scales in
    tl.add(
      heroBgRef.current!,
      {
        scale: [1.3, 1],
        opacity: [0, 1],
        duration: 1200,
        ease: "outCubic",
      },
      "-=300"
    );

    // Title characters stagger in
    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll(".char");
      tl.add(
        chars,
        {
          translateY: [120, 0],
          opacity: [0, 1],
          skewY: [8, 0],
          duration: 800,
          ease: "outCubic",
          delay: stagger(35),
        },
        "-=900"
      );
    }

    // Category/year label slides up
    tl.add(
      categoryRef.current!,
      {
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 600,
        ease: "outCubic",
      },
      "-=500"
    );

    // Scroll indicator fades in
    tl.add(
      scrollIndicatorRef.current!,
      {
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 500,
      },
      "-=300"
    );

    // Close button + back button
    tl.add(
      closeRef.current!,
      {
        opacity: [0, 1],
        rotate: [-90, 0],
        duration: 400,
      },
      "-=400"
    );
    tl.add(
      backRef.current!,
      {
        opacity: [0, 1],
        translateX: [-20, 0],
        duration: 400,
      },
      "-=300"
    );
  }, []);

  /* ── Exit animation (close) ── */
  const animateOut = useCallback(() => {
    animate(overlayRef.current!, {
      translateY: "100%",
      duration: 600,
      ease: "inOutQuart",
      onComplete: onClose,
    });
  }, [onClose]);

  /* ── Exit animation (navigate next) ── */
  const handleNavigateNext = useCallback(() => {
    if (!onNavigateNext) return;
    // Keep body locked during transition so the page doesn't jump
    document.body.style.overflow = "hidden";
    animate(overlayRef.current!, {
      translateY: "-6%",
      opacity: [1, 0],
      duration: 500,
      ease: "inQuart",
      onComplete: () => {
        onNavigateNext();
      },
    });
  }, [onNavigateNext]);

  /* ── Mount lifecycle ── */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    animateIn();
    return () => {
      document.body.style.overflow = "";
    };
  }, [animateIn]);

  /* ── Scroll-driven parallax & reveals (rAF-based, no ScrollTrigger) ── */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const onScroll = () => {
      const scrollTop = container.scrollTop;
      const viewH = container.clientHeight;

      // Hero parallax: background shifts & title fades out
      if (heroBgRef.current) {
        const progress = Math.min(1, scrollTop / viewH);
        heroBgRef.current.style.transform = `translateY(${progress * 30}%) scale(${1 + progress * 0.08})`;
      }
      if (titleRef.current) {
        const titleProgress = Math.min(1, scrollTop / (viewH * 0.5));
        titleRef.current.style.opacity = String(1 - titleProgress * 0.7);
      }

      // Scroll indicator fades out
      if (scrollIndicatorRef.current) {
        const fadeP = Math.min(1, scrollTop / (viewH * 0.15));
        scrollIndicatorRef.current.style.opacity = String(1 - fadeP);
      }

      // Info card reveal
      if (infoCardRef.current && !revealedSet.current.has(infoCardRef.current)) {
        const rect = infoCardRef.current.getBoundingClientRect();
        if (rect.top < viewH * 0.85) {
          revealedSet.current.add(infoCardRef.current);
          animate(infoCardRef.current, {
            translateY: [80, 0],
            opacity: [0, 1],
            duration: 900,
            ease: "outQuart",
          });
          // Stagger meta items inside
          const metaItems = infoCardRef.current.querySelectorAll("[data-meta-item]");
          animate(metaItems, {
            translateY: [40, 0],
            opacity: [0, 1],
            duration: 700,
            delay: stagger(100, { start: 200 }),
            ease: "outCubic",
          });
        }
      }

      // Gallery items reveal
      galleryRefs.current.forEach((el) => {
        if (!el || revealedSet.current.has(el)) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < viewH * 0.85) {
          revealedSet.current.add(el);

          // Main element entrance
          animate(el, {
            translateY: [100, 0],
            opacity: [0, 1],
            duration: 1000,
            ease: "outQuart",
          });

          // Text word stagger
          const words = el.querySelectorAll("[data-word]");
          if (words.length) {
            animate(words, {
              translateY: [30, 0],
              opacity: [0, 1],
              duration: 600,
              delay: stagger(40, { start: 300 }),
              ease: "outCubic",
            });
          }
        }

        // Parallax for images (continuous)
        if (el.dataset.galleryType === "full" || el.dataset.galleryType === "side") {
          const rect = el.getBoundingClientRect();
          const inView = rect.top < viewH && rect.bottom > 0;
          if (inView) {
            const parallaxEl = el.querySelector("[data-parallax]") as HTMLElement;
            if (parallaxEl) {
              const elCenter = rect.top + rect.height / 2;
              const viewCenter = viewH / 2;
              const dist = (elCenter - viewCenter) / viewH;
              parallaxEl.style.transform = `translateY(${dist * -12}%)`;
            }
          }
        }
      });

      // Next project section reveal
      if (nextSectionRef.current && !revealedSet.current.has(nextSectionRef.current)) {
        const rect = nextSectionRef.current.getBoundingClientRect();
        if (rect.top < viewH * 0.9) {
          revealedSet.current.add(nextSectionRef.current);
          animate(nextSectionRef.current, {
            scale: [0.92, 1],
            opacity: [0, 1],
            duration: 900,
            ease: "outQuart",
          });
        }
      }
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Escape to close ── */
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") animateOut();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [animateOut]);

  /* ── Helpers ── */
  const titleChars = project.title.split("").map((char, i) => (
    <span
      key={i}
      className="char inline-block"
      style={{ whiteSpace: char === " " ? "pre" : undefined }}
    >
      {char}
    </span>
  ));

  const splitWords = (text: string) =>
    text.split(" ").map((word, i) => (
      <span key={i} data-word className="inline-block opacity-0" style={{ marginRight: "0.3em" }}>
        {word}
      </span>
    ));

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[60] bg-background"
      style={{ transform: "translateY(100%)" }}
    >
      {/* ── Close button ── */}
      <button
        ref={closeRef}
        onClick={animateOut}
        className="fixed top-6 right-8 z-[70] flex h-11 w-11 items-center justify-center border border-border/50 bg-background/80 opacity-0 backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white"
        aria-label="Close project"
        style={{ cursor: "pointer" }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M1 1L13 13M13 1L1 13"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* ── Back button ── */}
      <button
        ref={backRef}
        onClick={animateOut}
        className="fixed top-6 left-8 z-[70] flex items-center gap-3 opacity-0 transition-colors duration-200 group"
        aria-label="Back to projects"
        style={{ cursor: "pointer" }}
      >
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="transition-transform duration-300 group-hover:-translate-x-1">
          <path d="M20 6H1M1 6L6 1M1 6L6 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-heading text-[10px] font-light uppercase tracking-[0.4em] text-muted transition-colors duration-200 group-hover:text-accent">
          Back
        </span>
      </button>

      {/* ── Scrollable content ── */}
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {/* ═══════ HERO ═══════ */}
        <div ref={heroRef} className="relative h-screen overflow-hidden">
          <div
            ref={heroBgRef}
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
            style={{ willChange: "transform", opacity: 0 }}
          >
            {project.heroImage ? (
              <img
                src={project.heroImage}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="font-heading text-[clamp(4rem,18vw,16rem)] font-extralight text-foreground/[0.03] select-none">
                  {project.title}
                </span>
              </div>
            )}
          </div>

          {/* Gradient scrim at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/80 via-background/30 to-transparent" />

          {/* Hero text — bottom-left anchored */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-20">
            <div ref={categoryRef} className="mb-4 flex items-center gap-4 opacity-0">
              <span className="text-[10px] font-light uppercase tracking-[0.4em] text-accent">
                {project.category}
              </span>
              <span className="h-px w-8 bg-accent/30" />
              <span className="text-[10px] font-light uppercase tracking-[0.3em] text-muted">
                {project.year}
              </span>
            </div>
            <div className="overflow-hidden">
              <h1
                ref={titleRef}
                className="font-heading text-5xl font-light uppercase tracking-tight text-foreground md:text-8xl lg:text-[clamp(5rem,10vw,12rem)]"
                style={{ lineHeight: 0.95 }}
              >
                {titleChars}
              </h1>
            </div>
          </div>

          {/* Scroll indicator — bottom-right */}
          <div
            ref={scrollIndicatorRef}
            className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-0 md:right-16"
          >
            <span className="text-[9px] font-light uppercase tracking-[0.4em] text-muted">
              Scroll
            </span>
            <div className="relative h-10 w-px bg-border/40 overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-accent"
                style={{
                  height: "40%",
                  animation: "scrollPulse 1.8s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>

        {/* ═══════ PROJECT INFO CARD ═══════ */}
        <div className="px-8 py-24 md:px-16 lg:px-32">
          <div
            ref={infoCardRef}
            className="mx-auto max-w-5xl border border-border/40 bg-card/50 p-8 opacity-0 backdrop-blur-sm md:p-12 lg:p-16"
            style={{ transform: "translateY(80px)" }}
          >
            {/* Meta grid */}
            <div className="mb-10 grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { label: "Client", value: project.client },
                { label: "Role", value: project.role },
                { label: "Year", value: project.year },
                { label: "Category", value: project.category },
              ].map((item) => (
                <div key={item.label} data-meta-item className="opacity-0" style={{ transform: "translateY(40px)" }}>
                  <p className="mb-2 text-[9px] font-light uppercase tracking-[0.5em] text-accent">
                    {item.label}
                  </p>
                  <p className="font-heading text-sm font-light text-foreground md:text-base">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="mb-10 h-px w-full bg-border/30" />

            {/* Description */}
            <p className="max-w-3xl font-body text-base font-light leading-[1.8] text-muted md:text-lg">
              {project.description}
            </p>
          </div>
        </div>

        {/* ═══════ GALLERY ═══════ */}
        <div className="flex flex-col">
          {project.gallery.map((item, i) => {
            if (item.type === "full") {
              return (
                <div
                  key={i}
                  ref={(el) => { galleryRefs.current[i] = el; }}
                  data-gallery-type="full"
                  className="relative overflow-hidden opacity-0"
                  style={{ height: "90vh", transform: "translateY(100px)" }}
                >
                  <div
                    data-parallax
                    className="absolute inset-[-10%]"
                    style={{ willChange: "transform" }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.caption || project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className={`h-full w-full bg-gradient-to-br ${item.gradient || project.gradient}`}
                      />
                    )}
                  </div>
                  {item.caption && (
                    <div className="absolute bottom-8 left-8 md:left-16">
                      <div className="flex items-center gap-3">
                        <span className="h-px w-6 bg-accent/50" />
                        <p className="text-[10px] font-light uppercase tracking-[0.4em] text-foreground/60">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.type === "side-by-side") {
              return (
                <div
                  key={i}
                  ref={(el) => { galleryRefs.current[i] = el; }}
                  data-gallery-type="side"
                  className="grid gap-1 opacity-0 md:grid-cols-2"
                  style={{ transform: "translateY(100px)" }}
                >
                  {(item.images || []).map((img, j) => (
                    <div
                      key={j}
                      className="relative overflow-hidden"
                      style={{ height: "70vh" }}
                    >
                      <div
                        data-parallax
                        className="absolute inset-[-10%]"
                        style={{ willChange: "transform" }}
                      >
                        {img ? (
                          <img
                            src={img}
                            alt={`${project.title} ${j + 1}`}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div
                            className={`h-full w-full bg-gradient-to-br ${project.gradient}`}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            }

            if (item.type === "text") {
              return (
                <div
                  key={i}
                  ref={(el) => { galleryRefs.current[i] = el; }}
                  data-gallery-type="text"
                  className="flex items-center justify-center px-8 py-32 opacity-0 md:px-16 lg:px-32"
                  style={{ transform: "translateY(100px)" }}
                >
                  <div className="max-w-3xl">
                    <p className="font-heading text-2xl font-light leading-relaxed text-foreground md:text-4xl lg:text-5xl" style={{ lineHeight: 1.3 }}>
                      {splitWords(item.text || "")}
                    </p>
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* ═══════ NEXT PROJECT ═══════ */}
        {nextProject && onNavigateNext && (
          <div
            ref={nextSectionRef}
            className="opacity-0"
            style={{ transform: "scale(0.92)" }}
          >
            <div className="px-8 pt-20 pb-4 md:px-16 lg:px-32">
              <p className="text-[10px] font-light uppercase tracking-[0.5em] text-muted">
                Next Project
              </p>
            </div>
            <div
              onClick={handleNavigateNext}
              className="group relative cursor-pointer overflow-hidden"
              style={{ height: "60vh", cursor: "pointer" }}
              data-cursor="Next"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${nextProject.gradient} transition-transform duration-700 group-hover:scale-105`}>
                {nextProject.heroImage ? (
                  <img
                    src={nextProject.heroImage}
                    alt={nextProject.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-heading text-[clamp(3rem,10vw,10rem)] font-extralight text-foreground/[0.04] select-none">
                      {nextProject.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Gradient scrim */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/70 to-transparent" />

              {/* Next project info */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
                <div className="mb-3 flex items-center gap-4">
                  <span className="text-[10px] font-light uppercase tracking-[0.4em] text-accent">
                    {nextProject.category}
                  </span>
                  <span className="h-px w-6 bg-accent/30" />
                  <span className="text-[10px] font-light text-muted">
                    {nextProject.year}
                  </span>
                </div>
                <h2 className="font-heading text-4xl font-light uppercase tracking-tight text-foreground md:text-6xl lg:text-7xl transition-transform duration-500 group-hover:translate-x-4">
                  {nextProject.title}
                </h2>
              </div>

              {/* Arrow indicator */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 transition-all duration-500 group-hover:opacity-100 md:right-16">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-accent">
                  <path d="M8 16H24M24 16L18 10M24 16L18 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Bottom progress line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
            </div>
          </div>
        )}

        {/* ── Back to work footer ── */}
        <div className="flex items-center justify-center py-24">
          <button
            onClick={animateOut}
            className="group flex items-center gap-4"
            data-cursor="Back"
            style={{ cursor: "pointer" }}
          >
            <span className="h-px w-8 bg-muted transition-all duration-300 group-hover:w-12 group-hover:bg-accent" />
            <span className="font-heading text-[10px] font-light uppercase tracking-[0.4em] text-muted transition-colors duration-300 group-hover:text-accent">
              Back to work
            </span>
          </button>
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}

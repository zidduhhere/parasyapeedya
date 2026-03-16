"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LoadingAnimation({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const flipContainerRef = useRef<HTMLDivElement>(null);
  const redBgRef = useRef<HTMLDivElement>(null);
  const logoGraphicsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // Phase 1: Fade in the logo circle
    tl.fromTo(
      circleRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
    );

    // Phase 2: First flip - show back face
    tl.to(flipContainerRef.current, {
      rotateY: 180,
      duration: 0.8,
      ease: "power2.inOut",
      delay: 0.3,
    });

    // Phase 3: Flip back to front
    tl.to(flipContainerRef.current, {
      rotateY: 360,
      duration: 0.8,
      ease: "power2.inOut",
      delay: 0.3,
    });

    // Phase 4: Second flip to back
    tl.to(flipContainerRef.current, {
      rotateY: 540,
      duration: 0.6,
      ease: "power2.inOut",
      delay: 0.2,
    });

    // Phase 5: Fade out logo graphics, then expand red
    tl.to(logoGraphicsRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.2,
    });

    tl.to(redBgRef.current, {
      scale: 30,
      duration: 1,
      ease: "power3.inOut",
    });

    // Phase 6: Shrink red circle down to navbar logo position
    tl.add(() => {
      const navLogo = document.getElementById("navbar-logo");
      if (!navLogo || !redBgRef.current || !containerRef.current) return;

      const logoRect = navLogo.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      // Target: center of the navbar logo, relative to container center
      const targetX =
        logoRect.left + logoRect.width / 2 - (containerRect.width / 2);
      const targetY =
        logoRect.top + logoRect.height / 2 - (containerRect.height / 2);
      const targetScale = logoRect.width / 100; // 100 = original red circle size

      gsap.to(redBgRef.current, {
        scale: targetScale,
        x: targetX,
        y: targetY,
        duration: 1,
        ease: "power3.out",
        onComplete: () => {
          // Phase 7: Fade out the loading container
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        },
      });
    });

    // Add enough time for the shrink + fade to complete before onComplete
    tl.to({}, { duration: 1.5 });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
    >
      <div
        ref={circleRef}
        className="relative"
        style={{ width: 100, height: 100 }}
      >
        {/* Red circle background */}
        <div
          ref={redBgRef}
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: "#B80303" }}
        />

        {/* Logo graphics wrapper */}
        <div ref={logoGraphicsRef} className="relative w-full h-full">
          <div
            ref={flipContainerRef}
            className="relative w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front face */}
            <div
              className="absolute inset-0"
              style={{ backfaceVisibility: "hidden" }}
            >
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="36" y1="32" x2="36" y2="67.2" stroke="white" strokeWidth="8" strokeLinecap="round" />
                <line x1="49" y1="43" x2="68" y2="43" stroke="white" strokeWidth="8" strokeLinecap="round" />
                <path d="M46.4 31.8598C54.4 31.6 68.8 30.4198 68.8 42.2598C68.8 54.0998 53.2 53.2 46.6298 55.0598" stroke="white" strokeWidth="8" strokeLinecap="round" />
              </svg>
            </div>

            {/* Back face */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="47" y1="65" x2="82.2" y2="65" stroke="white" strokeWidth="8" strokeLinecap="round" />
                <line x1="81" y1="34" x2="81" y2="53" stroke="white" strokeWidth="8" strokeLinecap="round" />
                <path d="M14.1567 65.4C13.8969 57.4 12.7167 43 24.5567 43C36.3967 43 35.4969 58.6 37.3567 65.1703" stroke="white" strokeWidth="8" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

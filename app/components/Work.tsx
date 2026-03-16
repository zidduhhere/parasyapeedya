"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectDetail, { type ProjectData } from "./ProjectDetail";

gsap.registerPlugin(ScrollTrigger);

const projects: ProjectData[] = [
  {
    title: "Meridian Finance",
    category: "Branding / Web Design",
    year: "2025",
    description:
      "A fintech platform reborn with bold identity and seamless user experience across all touchpoints. We stripped away the noise and rebuilt the brand from zero — typography-first, data-driven, unmistakably modern.",
    gradient: "from-[#f0f0f0] to-[#e8e8ed]",
    heroImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1800&q=85&fit=crop",
    role: "Branding, Web Design, Development",
    client: "Meridian Financial Services",
    gallery: [
      {
        type: "full",
        caption: "Brand Identity System",
        gradient: "from-[#e8e8ed] to-[#d8d8dd]",
        image: "https://images.unsplash.com/photo-1642543348745-268b5f3cb013?w=1800&q=85&fit=crop",
      },
      {
        type: "text",
        text: "We designed a system that breathes confidence — every pixel calibrated for trust, every interaction tuned for clarity.",
      },
      {
        type: "side-by-side",
        images: [
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85&fit=crop",
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85&fit=crop",
        ],
      },
      {
        type: "full",
        caption: "Dashboard Experience",
        gradient: "from-[#eaeaef] to-[#dddde2]",
        image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=1800&q=85&fit=crop",
      },
      {
        type: "text",
        text: "Data is only powerful when it's understood. We made complexity feel effortless.",
      },
      {
        type: "full",
        caption: "Mobile Application",
        gradient: "from-[#f0f0f0] to-[#e5e5ea]",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1800&q=85&fit=crop",
      },
    ],
  },
  {
    title: "Aurelia Studio",
    category: "UI/UX / Development",
    year: "2024",
    description:
      "Luxury interior design studio brought to life with immersive digital storytelling. A canvas where architecture meets interaction — every scroll reveals a new dimension of their craft.",
    gradient: "from-[#f2eded] to-[#ede8e8]",
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=85&fit=crop",
    role: "UI/UX Design, Frontend Development",
    client: "Aurelia Interior Design",
    gallery: [
      {
        type: "full",
        caption: "Homepage Experience",
        gradient: "from-[#ede8e8] to-[#e0d8d8]",
        image: "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=1800&q=85&fit=crop",
      },
      {
        type: "side-by-side",
        images: [
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=85&fit=crop",
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85&fit=crop",
        ],
      },
      {
        type: "text",
        text: "Luxury is in the restraint. We let the spaces speak, framing each project as an experience rather than a showcase.",
      },
      {
        type: "full",
        caption: "Project Gallery",
        gradient: "from-[#f2eded] to-[#e8e0e0]",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=1800&q=85&fit=crop",
      },
      {
        type: "full",
        caption: "Responsive Design",
        gradient: "from-[#eee8e8] to-[#e2dcdc]",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1800&q=85&fit=crop",
      },
    ],
  },
  {
    title: "Novu Health",
    category: "Product Design / App",
    year: "2024",
    description:
      "Health tracking reimagined with clarity, compassion, and a human-first approach. We transformed dense medical data into an experience that feels personal, approachable, and empowering.",
    gradient: "from-[#edf2ef] to-[#e8ede9]",
    heroImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&q=85&fit=crop",
    role: "Product Design, UX Research, Prototyping",
    client: "Novu Health Technologies",
    gallery: [
      {
        type: "full",
        caption: "App Interface",
        gradient: "from-[#e8ede9] to-[#dce3dd]",
        image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1800&q=85&fit=crop",
      },
      {
        type: "text",
        text: "Health data shouldn't feel clinical. We gave numbers a human voice — warm, clear, and always encouraging.",
      },
      {
        type: "side-by-side",
        images: [
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&q=85&fit=crop",
          "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=900&q=85&fit=crop",
        ],
      },
      {
        type: "full",
        caption: "Design System",
        gradient: "from-[#edf2ef] to-[#e0e8e2]",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1800&q=85&fit=crop",
      },
      {
        type: "text",
        text: "Every component was designed for accessibility first, beauty second — and we didn't compromise on either.",
      },
      {
        type: "full",
        caption: "Onboarding Flow",
        gradient: "from-[#e8ede9] to-[#d8e0da]",
        image: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=1800&q=85&fit=crop",
      },
    ],
  },
];


export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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

      projectsRef.current.forEach((project) => {
        if (!project) return;

        const image = project.querySelector("[data-project-image]");
        const content = project.querySelector("[data-project-content]");

        gsap.fromTo(
          project,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: project, start: "top 85%" },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: project,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: content, start: "top 85%" },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;
  const nextProject =
    activeIndex !== null && activeIndex < projects.length - 1
      ? projects[activeIndex + 1]
      : undefined;

  return (
    <>
      <section ref={sectionRef} id="work" className="px-6 py-32 bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl">
          <div ref={headingRef} className="mb-20 opacity-0">
            <p className="mb-4 text-xs font-light uppercase tracking-[0.4em] text-accent">
              Selected Work
            </p>
            <h2 className="font-heading text-4xl font-light tracking-tight text-foreground md:text-6xl">
              Projects that speak
              <br />
              <span className="italic text-muted">for themselves.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-32">
            {projects.map((project, i) => (
              <div
                key={project.title}
                ref={(el) => { projectsRef.current[i] = el; }}
                data-cursor="View"
                className="group opacity-0"
                onClick={() => setActiveIndex(i)}
              >
                <div className="relative mb-8 overflow-hidden">
                  <div
                    data-project-image
                    className={`flex h-[50vh] items-center justify-center bg-gradient-to-br ${project.gradient} md:h-[70vh]`}
                  >
                    {project.heroImage ? (
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-heading text-[clamp(3rem,10vw,10rem)] font-extralight text-foreground/[0.06] select-none">
                        {project.title}
                      </span>
                    )}
                  </div>

                  {/* Hover reveal overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-all duration-500 group-hover:bg-foreground/[0.03]">
                    <span className="font-heading text-sm font-light uppercase tracking-[0.4em] text-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                      View Project
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </div>

                <div
                  data-project-content
                  className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
                >
                  <div>
                    <div className="mb-2 flex items-center gap-4">
                      <span className="text-xs font-light uppercase tracking-[0.3em] text-muted">
                        {project.category}
                      </span>
                      <span className="h-px w-8 bg-border" />
                      <span className="text-xs font-light text-muted">{project.year}</span>
                    </div>
                    <h3 className="font-heading text-3xl font-light text-foreground md:text-4xl">
                      {project.title}
                    </h3>
                  </div>
                  <p className="max-w-sm text-sm font-light leading-relaxed text-muted md:text-right">
                    {project.description.slice(0, project.description.indexOf(".") + 1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project detail overlay */}
      {activeProject && activeIndex !== null && (
        <ProjectDetail
          key={activeIndex}
          project={activeProject}
          nextProject={nextProject}
          onClose={() => setActiveIndex(null)}
          onNavigateNext={
            nextProject ? () => setActiveIndex(activeIndex + 1) : undefined
          }
        />
      )}
    </>
  );
}

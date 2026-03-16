"use client";

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <svg
            width="20"
            height="20"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="100" height="100" rx="50" fill="#B80303" />
            <line x1="36" y1="32" x2="36" y2="67.2" stroke="white" strokeWidth="8" strokeLinecap="round" />
            <line x1="49" y1="43" x2="68" y2="43" stroke="white" strokeWidth="8" strokeLinecap="round" />
            <path d="M46.4 31.8598C54.4 31.6 68.8 30.4198 68.8 42.2598C68.8 54.0998 53.2 53.2 46.6298 55.0598" stroke="white" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <span className="text-xs font-light text-muted">
            &copy; {new Date().getFullYear()} PARASYAPEEDYA
          </span>
        </div>

        <div className="flex gap-8">
          {["Twitter", "Instagram", "LinkedIn", "Behance"].map((social) => (
            <a
              key={social}
              href="#"
              className="hover-underline-slide text-xs font-light uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-foreground"
            >
              {social}
            </a>
          ))}
        </div>

        <span className="text-xs font-light text-muted/40">
          Bold by design. Built to last.
        </span>
      </div>
    </footer>
  );
}

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { servicesContent } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const [openIndex, setOpenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  // Track viewport width so hover behaviors stay desktop-only.
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll-triggered entrance for the top-right heading.
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = headingRef.current;
    if (!sectionEl || !headingEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingEl,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingEl,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-12 md:py-32"
    >
      {/* Top-right giant editorial heading */}
      <div className="mb-14 md:mb-20">
        <h2
          ref={headingRef}
          className="ml-auto select-none text-right text-[2.75rem] font-black uppercase leading-[0.88] tracking-tighter sm:text-[4rem] md:text-[7rem] lg:text-[8rem]"
        >
          {(servicesContent.headingLines || []).map((line) => (
            <span
              key={line}
              className="block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
              style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>

      {/* Full-bleed accordion spanning the entire viewport width */}
      <div className="-mx-6 border-t border-white/20 md:-mx-12">
        {(servicesContent.items || []).map((service, index) => {
          const isOpen = openIndex === index;
          const number = String(index + 1).padStart(2, "0");
          const panelId = `service-panel-${index}`;

          // Apply hover highlight only on desktop viewports.
          const desktopHoverClasses = isMobile
            ? ""
            : "md:hover:bg-lime md:hover:text-black";

          return (
            <div
              key={service.title}
              className={`group border-b border-white/20 transition-colors duration-300 ${
                isOpen
                  ? "bg-lime text-black"
                  : `bg-[#050505] text-white ${desktopHoverClasses}`
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-7 text-left md:px-12 md:py-10"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-8">
                  <span
                    className={`w-8 shrink-0 text-xs font-medium tracking-widest transition-colors duration-300 md:w-14 md:text-sm ${
                      isOpen
                        ? "text-black/70"
                        : isMobile
                          ? "text-zinc-400"
                          : "text-zinc-400 md:group-hover:text-black/70"
                    }`}
                  >
                    {number}
                  </span>

                  <span className="min-w-0 truncate whitespace-nowrap text-[1.1rem] font-light uppercase tracking-tight md:whitespace-normal md:text-[2.75rem] lg:text-[3rem]">
                    {service.title}
                  </span>
                </div>

                {/* Minimalist outlined arrow */}
                <svg
                  className={`h-6 w-6 shrink-0 transition-all duration-300 md:h-10 md:w-10 ${
                    isOpen
                      ? "-rotate-45 text-black"
                      : isMobile
                        ? "rotate-45 text-lime"
                        : "rotate-45 text-lime md:group-hover:text-black"
                  }`}
                  viewBox="0 0 46 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden="true"
                >
                  <path d="M2 12h42M34 3l10 9-10 9" />
                </svg>
              </button>

              {/* Smooth height + opacity panel using CSS grid rows */}
              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 gap-8 px-6 pb-9 pt-2 md:grid-cols-2 md:gap-12 md:px-12 md:pb-12 md:pt-4">
                    {/* Left: Capabilities list */}
                    <ul className="space-y-3 pl-0 md:pl-22">
                      {(service.capabilities || []).map((capability) => (
                        <li
                          key={capability}
                          className="flex items-start gap-3 text-sm font-light leading-relaxed md:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-2 w-2 shrink-0 transition-colors duration-300 ${
                              isOpen ? "bg-black" : "bg-lime"
                            }`}
                          />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Right: Description and optional CTA button */}
                    <div className="flex flex-col items-start gap-6">
                      <p className="max-w-xl text-sm font-light leading-relaxed md:text-base">
                        {service.description}
                      </p>

                      {service.cta ? (
                        <a
                          href={service.cta.href}
                          className="relative inline-block bg-black px-10 py-3 text-xs font-bold uppercase tracking-widest text-lime transition-opacity duration-300 hover:opacity-85"
                        >
                          {/* Four tiny technical corner marks */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-1.5 -top-1.5 h-2 w-2 border-l border-t border-black"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-1.5 -top-1.5 h-2 w-2 border-r border-t border-black"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2 w-2 border-b border-l border-black"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-2 w-2 border-b border-r border-black"
                          />
                          {service.cta.label}
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

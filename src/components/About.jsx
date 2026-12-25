import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  personalInfo,
  aboutContent,
  skillRows,
} from "../data/portfolioData.js";

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

// Load the about portrait dynamically so missing files fall back gracefully.
const aboutImages = import.meta.glob("../assets/about/about-portrait.*", {
  eager: true,
  import: "default",
});
const aboutPortraitUrl = Object.values(aboutImages)[0] || null;

// Strip surrounding punctuation so "Python," still matches "Python" in highlights.
function normalizeWord(word) {
  return word.replace(/^[^a-zA-Z0-9+#]+|[^a-zA-Z0-9+#]+$/g, "").toLowerCase();
}

export default function About() {
  const sectionRef = useRef(null);
  const mobileHeadingRef = useRef(null);
  const desktopHeadingRef = useRef(null);
  const cardRef = useRef(null);

  const highlightSet = new Set(
    (aboutContent.highlights || []).map((term) => term.toLowerCase())
  );
  const words = aboutContent.paragraph.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const mobileHeadingEl = mobileHeadingRef.current;
    const desktopHeadingEl = desktopHeadingRef.current;
    const cardEl = cardRef.current;

    if (!sectionEl || !cardEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Animate only the active heading so ScrollTrigger matches the visible layout.
      mm.add("(max-width: 767px)", () => {
        if (!mobileHeadingEl) return;
        gsap.fromTo(
          mobileHeadingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mobileHeadingEl,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      mm.add("(min-width: 768px)", () => {
        if (!desktopHeadingEl) return;
        gsap.fromTo(
          desktopHeadingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: desktopHeadingEl,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // Progressive word-by-word highlight as the visitor scrolls past the card.
      const wordEls = cardEl.querySelectorAll("[data-word]");
      if (wordEls.length > 0) {
        gsap.fromTo(
          wordEls,
          { color: "#52525b", opacity: 0.2 },
          {
            color: (_, el) => (el.dataset.highlight ? "#ffffff" : "#d4d4d8"),
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: cardEl,
              start: "top 85%",
              end: "bottom 50%",
              scrub: true,
            },
          }
        );
      }
    }, sectionEl);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const visibleSkillRows = skillRows.slice(0, 4);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#050505] text-white"
    >
      {/* Intro area */}
      <div className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col justify-center px-6 py-24 md:px-12 md:py-32">
        {/* Mobile Intro heading (centered above portrait & card) */}
        <h2
          ref={mobileHeadingRef}
          className="mb-10 select-none text-center text-[18vw] font-black uppercase leading-[0.85] tracking-tighter sm:text-[8rem] md:hidden"
        >
          <span
            className="inline-block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
            style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
          >
            {aboutContent.heading}
          </span>
        </h2>

        <div className="flex flex-col items-center gap-10 md:flex-row md:items-end md:gap-12 lg:gap-16">
          {/* Left column: portrait */}
          <div className="flex w-[190px] shrink-0 justify-center sm:w-[220px] md:w-[250px] md:justify-start lg:w-[260px]">
            {aboutPortraitUrl ? (
              <img
                src={aboutPortraitUrl}
                alt={`${personalInfo.name} — ${personalInfo.role}, TAP Academy student`}
                className="h-auto w-full object-contain"
                style={{ filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.7))" }}
              />
            ) : (
              <div className="flex aspect-[3/4] w-full items-center justify-center border border-white/15 bg-white/5 px-4 text-center text-xs uppercase tracking-[0.2em] text-zinc-400">
                About portrait missing
              </div>
            )}
          </div>

          {/* Right column: Desktop Intro heading + glass bio card */}
          <div className="flex w-full flex-1 flex-col">
            <h2
              ref={desktopHeadingRef}
              className="mb-8 hidden select-none text-[8rem] font-black uppercase leading-[0.85] tracking-tighter md:block lg:text-[11rem]"
            >
              <span
                className="inline-block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
              >
                {aboutContent.heading}
              </span>
            </h2>

            <div
              ref={cardRef}
              className="w-full rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors duration-500 hover:bg-white/[0.08] md:p-10"
            >
              <p className="text-center text-base font-light leading-relaxed text-zinc-300 md:text-left md:text-[20px]">
                <span className="mr-2 font-semibold text-white">
                  {aboutContent.greeting}
                </span>
                {words.map((word, index) => {
                  const isHighlight = highlightSet.has(normalizeWord(word));
                  return (
                    <span
                      key={`${word}-${index}`}
                      data-word=""
                      data-highlight={isHighlight ? "true" : undefined}
                      className={
                        isHighlight
                          ? "font-semibold text-white"
                          : "font-light text-zinc-300"
                      }
                    >
                      {word}
                      {index < words.length - 1 ? " " : ""}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width bottom skills marquee */}
      {visibleSkillRows.length > 0 && (
        <div
          aria-label="Technical skills"
          className="w-full border-t border-white/5 bg-[#030303] py-4 md:py-6"
        >
          {visibleSkillRows.map((row, rowIndex) => {
            // Rows 1 & 3 scroll LEFT -> RIGHT; rows 2 & 4 scroll RIGHT -> LEFT.
            const directionClass =
              rowIndex % 2 === 0 ? "marquee-right" : "marquee-left";
            const repeatedHalf = [
              ...row.items,
              ...row.items,
              ...row.items,
            ];

            return (
              <div
                key={row.label}
                className="relative flex w-full items-center overflow-hidden border-b border-white/5 py-4 last:border-b-0 md:py-5"
              >
                {/* Left pinned category label with solid-to-transparent fade mask */}
                <div
                  className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 flex min-w-[155px] items-center pl-6 pr-16 md:min-w-[220px] md:pl-12 md:pr-24"
                  style={{
                    background:
                      "linear-gradient(to right, #030303 0%, #030303 65%, rgba(3, 3, 3, 0.85) 82%, transparent 100%)",
                  }}
                >
                  <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white md:text-xs">
                    {row.label}
                  </span>
                </div>

                {/* Seamless two-half marquee track */}
                <div className={`flex w-max items-center ${directionClass}`}>
                  <div className="flex shrink-0 items-center">
                    {repeatedHalf.map((skill, idx) => (
                      <span
                        key={`${row.label}-a-${idx}`}
                        className="flex items-center whitespace-nowrap text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 md:text-[18px]"
                      >
                        <span className="px-4 md:px-6">{skill}</span>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                      </span>
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center"
                  >
                    {repeatedHalf.map((skill, idx) => (
                      <span
                        key={`${row.label}-b-${idx}`}
                        className="flex items-center whitespace-nowrap text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 md:text-[18px]"
                      >
                        <span className="px-4 md:px-6">{skill}</span>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

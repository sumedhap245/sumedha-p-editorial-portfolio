import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectsContent } from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

// Load all project images eagerly and index them by filename stem (e.g. "project-1").
const projectAssetModules = import.meta.glob(
  "../assets/projects/*.{png,jpg,jpeg,webp,svg}",
  { eager: true, import: "default" }
);

const projectImagesById = Object.entries(projectAssetModules).reduce(
  (acc, [path, url]) => {
    const fileName = path.split("/").pop() || "";
    const stem = fileName.replace(/\.[^.]+$/, "");
    if (stem) acc[stem] = url;
    return acc;
  },
  {}
);

// Render *asterisk* segments as lowercase light italic serif in gray.
function renderTitleLine(line) {
  const parts = line.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, idx) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      const inner = part.slice(1, -1);
      return (
        <span
          key={`${part}-${idx}`}
          className="font-[family-name:var(--font-serif-accent)] font-light italic lowercase text-[#9CA3AF]"
        >
          {inner}
        </span>
      );
    }
    return <span key={`${part}-${idx}`}>{part}</span>;
  });
}

function getPlainTitle(titleLines) {
  return (titleLines || []).join(" ").replace(/\*/g, "");
}

function ArrowUpRight({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function Projects({ onCtaClick }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const items = sectionEl.querySelectorAll("[data-project-item]");
      items.forEach((item) => {
        // Select explicitly in animation order so the image reveals first,
        // followed by number, title, description, and buttons.
        const targets = [
          item.querySelector("[data-proj-image]"),
          item.querySelector("[data-proj-number]"),
          item.querySelector("[data-proj-title]"),
          item.querySelector("[data-proj-desc]"),
          item.querySelector("[data-proj-buttons]"),
        ].filter(Boolean);
        if (targets.length === 0) return;

        // Animate image first, then number, title, description, and buttons.
        gsap.fromTo(
          targets,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, sectionEl);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
  }, []);

  const items = projectsContent.items || [];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] px-6 pb-24 pt-20 text-white md:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Two-column editorial header on desktop, stacked on mobile */}
        <div className="mb-24 flex flex-col gap-8 md:mb-32 md:flex-row md:items-end md:justify-between">
          <h2 className="select-none leading-[0.92] tracking-tighter">
            <span
              className="inline-block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-[2.5rem] font-extrabold uppercase text-transparent sm:text-[3rem] md:text-[4.5rem] lg:text-[6rem]"
              style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
            >
              {projectsContent.headingMain}
            </span>{" "}
            <span className="font-[family-name:var(--font-serif-accent)] text-[2.5rem] font-light italic lowercase text-[#9CA3AF] sm:text-[3rem] md:text-[4.5rem] lg:text-[6rem]">
              {projectsContent.headingAccent}
            </span>
          </h2>

          <div className="flex flex-col items-start gap-6 md:items-start">
            <p className="max-w-[400px] text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base">
              {projectsContent.description}
            </p>

            {projectsContent.readMore ? (
              <a
                href={projectsContent.readMore.href}
                className="inline-flex items-center gap-2 rounded-full border border-lime bg-lime px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600]"
              >
                <span>{projectsContent.readMore.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Alternating editorial project list (no card backgrounds or borders) */}
        <div className="flex flex-col gap-24 md:gap-40">
          {items.map((project, index) => {
            const imageOnLeft = index % 2 === 0;
            const imageUrl = projectImagesById[project.id] || null;
            const plainTitle = getPlainTitle(project.title);

            const headPlacement = imageOnLeft
              ? "md:col-start-2 md:row-start-1 md:self-end md:pb-6"
              : "md:col-start-1 md:row-start-1 md:self-end md:pb-6";

            const imagePlacement = imageOnLeft
              ? "md:col-start-1 md:row-start-1 md:row-span-2"
              : "md:col-start-2 md:row-start-1 md:row-span-2";

            const bodyPlacement = imageOnLeft
              ? "md:col-start-2 md:row-start-2 md:self-start"
              : "md:col-start-1 md:row-start-2 md:self-start";

            return (
              <article
                key={project.id}
                data-project-item=""
                className="group grid grid-cols-1 gap-y-6 md:grid-cols-2 md:items-center md:gap-x-12 md:gap-y-0 lg:gap-x-20"
              >
                {/* Head block: number + title */}
                <div className={headPlacement}>
                  <p
                    data-proj-number=""
                    className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-lime"
                  >
                    {project.number}
                  </p>

                  <h3
                    data-proj-title=""
                    className="text-[clamp(1.9rem,6vw,4rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-white"
                  >
                    {(project.title || []).map((line, lineIdx) => (
                      <span key={`${project.id}-line-${lineIdx}`} className="block">
                        {renderTitleLine(line)}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* Image block: 16:10 image or dark gradient placeholder */}
                <div data-proj-image="" className={imagePlacement}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-zinc-900">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={`${plainTitle} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-black opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100">
                        <span className="text-xs font-medium uppercase tracking-[0.3em] text-zinc-500">
                          {project.id}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Body block: description + action pills */}
                <div className={bodyPlacement}>
                  <p
                    data-proj-desc=""
                    className="mb-8 max-w-[500px] text-sm font-light leading-[1.7] text-[#9CA3AF] md:text-base"
                  >
                    {project.description}
                  </p>

                  <div
                    data-proj-buttons=""
                    className="flex flex-wrap items-center gap-3"
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onCtaClick?.("live", project)}
                      className="inline-flex items-center gap-2 rounded-full border border-lime bg-lime px-6 py-2.5 text-sm font-medium text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onCtaClick?.("github", project)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

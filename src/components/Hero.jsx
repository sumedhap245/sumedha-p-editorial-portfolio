import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { personalInfo, heroContent } from "../data/portfolioData.js";

// Load the hero portrait dynamically so the app degrades cleanly if it is missing.
const heroImages = import.meta.glob("../assets/hero/hero-portrait.*", {
  eager: true,
  import: "default",
});
const heroPortraitUrl = Object.values(heroImages)[0] || null;

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Split role at the first space: first word bold, remainder light italic.
function splitRole(role) {
  const trimmed = (role || "").trim();
  const spaceIndex = trimmed.indexOf(" ");
  if (spaceIndex === -1) return { first: trimmed, rest: "" };
  return {
    first: trimmed.slice(0, spaceIndex),
    rest: trimmed.slice(spaceIndex + 1),
  };
}

export default function Hero() {
  const initialWord = personalInfo.brandName.toUpperCase();
  const finalWord = heroContent.finalWord.toUpperCase();
  const { first: roleFirst, rest: roleRest } = splitRole(personalInfo.role);

  const [displayText, setDisplayText] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return finalWord;
    }
    return initialWord;
  });

  const titleRef = useRef(null);
  const imageWrapRef = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const titleEl = titleRef.current;
    const imageEl = imageWrapRef.current;
    const subtitleEl = subtitleRef.current;
    const controlsEl = controlsRef.current;

    if (!titleEl || !imageEl || !subtitleEl || !controlsEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = () => window.innerWidth < 768;

    // Skip heavy entrance motion for users who prefer reduced motion.
    if (prefersReducedMotion) {
      gsap.set(titleEl, { top: isMobile() ? "20%" : "45%" });
      gsap.set(imageEl, { y: 0 });
      gsap.set([subtitleEl, controlsEl], { opacity: 1, y: 0 });
      document.body.style.overflow = "auto";
      return undefined;
    }

    let cancelled = false;
    let startTimeout = null;
    let pauseTimeout = null;
    let scrambleInterval = null;
    let timeline = null;
    let preloadImg = null;

    // Lock scrolling during the opening hero sequence.
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.set(titleEl, { top: "50%" });
      gsap.set(imageEl, { y: "100vh" });
      gsap.set([subtitleEl, controlsEl], { opacity: 0, y: 50 });
    });

    const playEntranceTimeline = () => {
      if (cancelled) return;
      ctx.add(() => {
        timeline = gsap.timeline({
          onComplete: () => {
            if (!cancelled) {
              document.body.style.overflow = "auto";
            }
          },
        });

        timeline
          .to(
            titleEl,
            {
              top: isMobile() ? "20%" : "45%",
              duration: 1.5,
              ease: "power3.inOut",
            },
            0
          )
          .to(
            imageEl,
            {
              y: 0,
              duration: 1.5,
              ease: "power3.out",
            },
            0
          )
          .to(
            [subtitleEl, controlsEl],
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: "power3.out",
              stagger: 0.2,
            },
            0.25
          );
      });
    };

    const startScramble = () => {
      if (cancelled) return;
      const targetLength = finalWord.length;
      let tick = 0;

      // Update letters every 50 ms; lock one correct letter every 100 ms (2 ticks).
      scrambleInterval = window.setInterval(() => {
        if (cancelled) return;
        const lockedCount = Math.floor(tick / 2);

        if (lockedCount >= targetLength) {
          window.clearInterval(scrambleInterval);
          scrambleInterval = null;
          setDisplayText(finalWord);
          pauseTimeout = window.setTimeout(playEntranceTimeline, 400);
          return;
        }

        let next = "";
        for (let i = 0; i < targetLength; i += 1) {
          if (i < lockedCount) {
            next += finalWord[i];
          } else if (finalWord[i] === " ") {
            next += " ";
          } else {
            next += LETTERS[Math.floor(Math.random() * LETTERS.length)];
          }
        }
        setDisplayText(next);
        tick += 1;
      }, 50);
    };

    const beginSequence = () => {
      if (cancelled) return;
      startTimeout = window.setTimeout(startScramble, 1000);
    };

    // Preload the hero image before kicking off the sequence.
    if (heroPortraitUrl) {
      preloadImg = new Image();
      preloadImg.onload = beginSequence;
      preloadImg.onerror = beginSequence;
      preloadImg.src = heroPortraitUrl;
      if (preloadImg.complete) {
        preloadImg.onload = null;
        preloadImg.onerror = null;
        beginSequence();
      }
    } else {
      beginSequence();
    }

    return () => {
      cancelled = true;
      if (preloadImg) {
        preloadImg.onload = null;
        preloadImg.onerror = null;
      }
      if (startTimeout) window.clearTimeout(startTimeout);
      if (pauseTimeout) window.clearTimeout(pauseTimeout);
      if (scrambleInterval) window.clearInterval(scrambleInterval);
      if (timeline) timeline.kill();
      ctx.revert();
      document.body.style.overflow = "auto";
    };
  }, [initialWord, finalWord]);

  return (
    <header
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Layer 1: Subtle radial charcoal-to-black studio background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #1c1c1f 0%, #050505 58%, #000000 100%)",
        }}
      />

      {/* Layer 2: Soft translucent overlay with light backdrop blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10 backdrop-blur-[2px]"
      />

      {/* Layer 3: Huge metallic scramble typography behind the portrait */}
      <h1
        ref={titleRef}
        aria-label={`${personalInfo.brandName} ${heroContent.finalWord}`}
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-full -translate-x-1/2 -translate-y-1/2 select-none text-center text-[16vw] font-black uppercase leading-none tracking-tighter md:text-[10rem] 2xl:text-[14rem]"
      >
        <span
          aria-hidden="true"
          className="inline-block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
          style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
        >
          {displayText}
        </span>
      </h1>

      {/* Layer 4: Full-body transparent portrait overlapping the typography */}
      <div
        ref={imageWrapRef}
        className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex w-full -translate-x-1/2 justify-center"
      >
        {heroPortraitUrl ? (
          <img
            src={heroPortraitUrl}
            alt={`${personalInfo.name} portrait`}
            className="h-auto w-auto max-h-[88vh] max-w-[72vw] object-contain md:max-w-[500px] xl:max-w-[650px]"
            style={{ filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.7))" }}
          />
        ) : (
          <div className="mb-24 border border-white/15 bg-white/5 px-6 py-4 text-xs uppercase tracking-[0.2em] text-zinc-400">
            Hero portrait missing (src/assets/hero/hero-portrait.png)
          </div>
        )}
      </div>

      {/* Layer 5: Role subtitle and contact controls in front of everything */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-5 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-[8%] md:pb-[8%]">
        <p
          ref={subtitleRef}
          className="text-center text-base leading-tight text-zinc-100 md:max-w-xl md:text-left md:text-[2.5rem] lg:text-[3.5rem]"
          style={{ textShadow: "0 4px 24px rgba(0,0,0,0.75)" }}
        >
          <span className="font-bold text-white">{roleFirst}</span>
          {roleRest ? (
            <span
              className="ml-2 font-light italic text-zinc-200 md:ml-3"
              style={{ fontFamily: "var(--font-serif-accent)" }}
            >
              {roleRest}
            </span>
          ) : null}
        </p>

        <div ref={controlsRef} className="flex items-center gap-3">
          <a
            href="#contact"
            aria-label={`Go to ${heroContent.ctaLabel}`}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-black/60"
          >
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-black/40 px-8 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-black/70"
          >
            {heroContent.ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}

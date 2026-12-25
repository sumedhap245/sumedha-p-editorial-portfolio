import {
  personalInfo,
  socialLinks,
  footerContent,
  academy,
} from "../data/portfolioData.js";

// Load the footer background image dynamically with a green-glow fallback.
const footerBgModules = import.meta.glob("../assets/footer/footer-bg.*", {
  eager: true,
  import: "default",
});
const footerBgUrl = Object.values(footerBgModules)[0] || null;
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const socialItems = [
    { label: "Instagram", url: socialLinks.instagram },
    { label: "YouTube", url: socialLinks.youtube },
    { label: "LinkedIn", url: socialLinks.linkedin },
    { label: "GitHub", url: socialLinks.github },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  const backgroundStyle = footerBgUrl
    ? {
        backgroundImage: `url("${footerBgUrl}")`,
        backgroundPosition: "center bottom",
        backgroundSize: "160%",
        backgroundRepeat: "no-repeat",
      }
    : {
        backgroundImage:
          "radial-gradient(ellipse at 50% 100%, rgba(120, 220, 40, 0.35) 0%, transparent 65%)",
        backgroundPosition: "center bottom",
        backgroundRepeat: "no-repeat",
      };

  return (
    <footer
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black px-6 pb-8 pt-20 text-white md:px-16 md:pb-10 md:pt-28"
      style={backgroundStyle}
    >
      {/* Vertical black-to-transparent overlay so text stays crisp over the glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent"
      />

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-16 md:gap-20">
        {/* Top content: two columns on desktop, stacked left-aligned on mobile */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Left column: label, large email link, horizontal nav links */}
          <div className="flex flex-col items-start">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              {footerContent.connectLabel}
            </p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="break-all text-[clamp(1.4rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-zinc-100 transition-colors duration-300 hover:text-lime"
            >
              {personalInfo.email}
            </a>

            <nav
              aria-label="Footer navigation"
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-400"
            >
              {(footerContent.navLinks || []).map((link, index) => (
                <span key={link.href} className="inline-flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  ) : null}
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </nav>
          </div>

          {/* Right column: CTA heading, supporting copy, white pill button */}
          <div className="flex flex-col items-start md:items-end md:text-right">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-4xl">
              {footerContent.ctaHeading}
            </h2>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-400 md:text-base">
              {footerContent.ctaText}
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-zinc-200"
            >
              {footerContent.ctaLabel}
            </a>
          </div>
        </div>

        {/* Lower block: social links row, huge signature typography, bottom legal row */}
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Social links row */}
          {socialItems.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6 md:pt-8">
              {socialItems.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200 transition-colors duration-200 hover:text-lime md:text-base"
                >
                  {social.label}
                </a>
              ))}
            </div>
          ) : null}

          {/* Huge centered agency-style brand signature */}
          <p className="select-none whitespace-nowrap text-center text-[12vw] font-bold uppercase leading-[0.88] tracking-tighter text-white">
            {personalInfo.brandName.toUpperCase()}
          </p>

          {/* Bottom minimal legal & credit row */}
          <div className="flex flex-col gap-3 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                © {CURRENT_YEAR} {personalInfo.name}. All Rights Reserved.
              </span>
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              <span>
                Trained at{" "}
                <a
                  href={academy.url}
                  target="_blank"
                  rel="noopener"
                  className="underline decoration-zinc-600 underline-offset-2 transition-colors duration-200 hover:text-zinc-200"
                >
                  {academy.name}
                </a>
              </span>
            </p>

            <div className="flex items-center gap-5">
              <a
                href="#home"
                className="transition-colors duration-200 hover:text-zinc-200"
              >
                Privacy policy
              </a>
              <a
                href="#home"
                className="transition-colors duration-200 hover:text-zinc-200"
              >
                Terms and conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

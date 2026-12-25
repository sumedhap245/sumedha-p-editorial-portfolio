import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  personalInfo,
  socialLinks,
  contactContent,
  emailjsConfig,
} from "../data/portfolioData.js";

gsap.registerPlugin(ScrollTrigger);

function SocialIcon({ name }) {
  switch (name) {
    case "instagram":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18.34V10H5.67v8.34h2.67ZM7 8.85a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Zm11.34 9.49v-4.58c0-2.45-1.31-3.59-3.06-3.59-1.41 0-2.04.78-2.39 1.32v-1.13H10.22c.04.75 0 7.98 0 7.98h2.67v-4.46c0-.24.02-.48.09-.65.19-.48.63-.98 1.36-.98.96 0 1.34.73 1.34 1.8v4.29h2.66Z" />
        </svg>
      );
    case "github":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const statusTimerRef = useRef(null);

  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  const socialItems = [
    { key: "instagram", label: "Instagram", url: socialLinks.instagram },
    { key: "youtube", label: "YouTube", url: socialLinks.youtube },
    { key: "linkedin", label: "LinkedIn", url: socialLinks.linkedin },
    { key: "github", label: "GitHub", url: socialLinks.github },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  // Clear status feedback timeout on unmount.
  useEffect(() => {
    return () => {
      if (statusTimerRef.current) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  // Subtle GSAP ScrollTrigger entrance timeline.
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const heading = sectionEl.querySelector("[data-contact-heading]");
      const infos = sectionEl.querySelectorAll("[data-contact-info]");
      const socials = sectionEl.querySelectorAll("[data-contact-social]");
      const fields = sectionEl.querySelectorAll("[data-contact-field]");
      const submit = sectionEl.querySelector("[data-contact-submit]");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 70%",
          once: true,
        },
      });

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.9 }
        );
      }

      if (infos.length > 0) {
        tl.fromTo(
          infos,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          "-=0.5"
        );
      }

      if (socials.length > 0) {
        tl.fromTo(
          socials,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        );
      }

      if (fields.length > 0) {
        tl.fromTo(
          fields,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.07 },
          "-=0.55"
        );
      }

      if (submit) {
        tl.fromTo(
          submit,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.35"
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const scheduleResetStatus = () => {
    if (statusTimerRef.current) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatus("idle");
    }, 4000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl) return;

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      Boolean(serviceId && templateId && publicKey) &&
      serviceId !== "YOUR_EMAILJS_SERVICE_ID" &&
      templateId !== "YOUR_EMAILJS_TEMPLATE_ID" &&
      publicKey !== "YOUR_EMAILJS_PUBLIC_KEY";

    setStatus("sending");

    if (!isConfigured) {
      // Fallback: open prefilled email client via mailto when EmailJS isn't configured.
      const data = new FormData(formEl);
      const name = String(data.get("user_name") || "").trim();
      const email = String(data.get("user_email") || "").trim();
      const phone = String(data.get("user_phone") || "").trim();
      const subject =
        String(data.get("subject") || "").trim() ||
        `Portfolio inquiry from ${name || "visitor"}`;
      const message = String(data.get("message") || "").trim();

      const bodyLines = [
        `From: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        "",
        message,
      ].filter((line) => line !== null);

      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      window.open(mailtoUrl, "_blank", "noopener,noreferrer");
      formEl.reset();
      setStatus("success");
      scheduleResetStatus();
      return;
    }

    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, formEl, publicKey);
      formEl.reset();
      setStatus("success");
    } catch (error) {
      console.error("Failed to send contact message:", error);
      setStatus("error");
    } finally {
      scheduleResetStatus();
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-16 md:py-32"
    >
      {/* Subtle bottom-center diffused neon-green horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(120, 200, 40, 0.18) 0%, rgba(120, 200, 40, 0.06) 35%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-16 md:grid-cols-[2fr_3fr] md:gap-12 lg:gap-20">
        {/* Left Column: Heading, contact info, social buttons */}
        <div className="flex flex-col justify-between">
          <div>
            <h2
              data-contact-heading=""
              className="select-none text-[clamp(3rem,9vw,6.5rem)] font-extrabold uppercase leading-[0.9] tracking-tighter"
            >
              <span
                className="inline-block bg-gradient-to-b from-white via-zinc-300 to-zinc-600 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.6))" }}
              >
                {contactContent.heading}
              </span>
            </h2>

            <div className="mt-12 space-y-8">
              <div data-contact-info="">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Email:
                </p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="break-all text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-lime md:text-2xl"
                >
                  {personalInfo.email}
                </a>
              </div>

              {personalInfo.phone ? (
                <div data-contact-info="">
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                    Phone:
                  </p>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                    className="text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-lime md:text-2xl"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          {socialItems.length > 0 ? (
            <div className="mt-12 md:mt-16">
              <p
                data-contact-info=""
                className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
              >
                {contactContent.followLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {socialItems.map((social) => (
                  <a
                    key={social.key}
                    data-contact-social=""
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/25 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(204,255,0,0.22)] md:h-12 md:w-12"
                  >
                    <SocialIcon name={social.key} />
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Right Column: Contact form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 self-center"
        >
          {/* Row 1: Name + Email */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div data-contact-field="" className="flex flex-col gap-2">
              <label
                htmlFor="contact-name"
                className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="user_name"
                type="text"
                required
                placeholder="Your full name"
                className="w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-200 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-lime/20"
              />
            </div>

            <div data-contact-field="" className="flex flex-col gap-2">
              <label
                htmlFor="contact-email"
                className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
              >
                Email address
              </label>
              <input
                id="contact-email"
                name="user_email"
                type="email"
                required
                placeholder="Your email address"
                className="w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-200 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-lime/20"
              />
            </div>
          </div>

          {/* Row 2: Phone + Subject */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div data-contact-field="" className="flex flex-col gap-2">
              <label
                htmlFor="contact-phone"
                className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
              >
                Phone
              </label>
              <input
                id="contact-phone"
                name="user_phone"
                type="tel"
                placeholder="Your phone number"
                className="w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-200 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-lime/20"
              />
            </div>

            <div data-contact-field="" className="flex flex-col gap-2">
              <label
                htmlFor="contact-subject"
                className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Subject"
                className="w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-200 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-lime/20"
              />
            </div>
          </div>

          {/* Message textarea */}
          <div data-contact-field="" className="flex flex-col gap-2">
            <label
              htmlFor="contact-message"
              className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Write something...."
              className="w-full resize-none rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 transition-all duration-200 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-lime/20"
            />
          </div>

          {/* Submit button */}
          <button
            data-contact-submit=""
            type="submit"
            disabled={status === "sending"}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-white px-6 py-4 text-sm font-semibold text-black transition-colors duration-200 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "sending" ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-black/25 border-t-black"
                />
                <span>Sending...</span>
              </>
            ) : (
              <span>Send Message</span>
            )}
          </button>

          {/* Accessible status feedback */}
          <p
            role="status"
            aria-live="polite"
            className="min-h-[1.25rem] text-center text-sm"
          >
            {status === "success" ? (
              <span className="text-emerald-400">
                Message sent successfully!
              </span>
            ) : status === "error" ? (
              <span className="text-rose-400">
                Something went wrong. Please try again or email directly.
              </span>
            ) : null}
          </p>
        </form>
      </div>
    </section>
  );
}

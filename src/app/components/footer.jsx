
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

/* Gradient colour stages */
const STAGES = [0.2, 0.49, 0.6, 0.8, 1];

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/* Build the gradient based on scroll progress */
function buildGradient(progress) {
  const stops = STAGES.map((stage, index) => {
    const previous = index === 0 ? 0 : STAGES[index - 1];

    const amount = Math.round(
      clamp01((progress - previous) / (stage - previous)) * 100
    );

    return `color-mix(in srgb, var(--fg-${index + 1}) ${amount}%, var(--fg-base)) ${Math.round(stage * 100)}%`;
  });

  return `linear-gradient(180deg, var(--fg-base) 0%, ${stops.join(", ")})`;
}

/* Social links */
const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    hover: "hover:bg-gradient-to-br hover:from-[#fba85a] hover:to-[#f87295]",
    path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    hover: "hover:bg-[#0A66C2]",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.05c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z",
  },
  {
    name: "GitHub",
    href: "https://github.com/",
    hover: "hover:bg-[#24292f]",
    path: "M12 2a10 10 0 0 0-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.9.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  },
];

const LINKS = [
  { label: "Home", id: "mohamad-haashim/home" },
  { label: "About", id: "mohamad-haashim/about" },
  { label: "Skills", id: "mohamad-haashim/skills" },
  { label: "Portfolio", id: "mohamad-haashim/portfolio" },
  { label: "Resume", id: "mohamad-haashim/resume" },
  { label: "Contact", id: "mohamad-haashim/contact" },
];

export default function Footer() {
  // JavaScript JSX: useRef(null), not useRef<HTMLElement | null>(null)
  const ref = useRef(null);

  const reduceMotion = useReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);

  /* Footer scroll progress */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  /* Update gradient while scrolling */
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setScrollProgress(clamp01(progress));
  });

  const gradientBackground = buildGradient(
    reduceMotion ? 1 : scrollProgress
  );

  return (
    <motion.footer
      ref={ref}
      className="relative isolate mt-16 w-[100vw] left-1/2 -translate-x-1/2 text-slate-300"
      style={{
        background: "var(--fg-base)",
      }}
    >
      {/* Progressive gradient background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: gradientBackground,
        }}
        aria-hidden="true"
      />

      {/* Footer content */}
      <div className="relative z-10">
        <div className="h-1 w-full bg-gradient-to-r from-[#fba85a] to-[#f87295]" />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">

          {/* Footer columns */}
          <div className="grid gap-8 md:grid-cols-3 items-start text-center md:text-left">

            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent">
                Haashim
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-xs mx-auto md:mx-0">
                Frontend developer crafting fast, responsive and delightful web and mobile experiences.
              </p>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-3 gap-y-2 gap-x-4 text-sm justify-items-center md:justify-items-start"
            >
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="hover:text-white hover:translate-x-0.5 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Social links */}
            <div className="flex flex-col items-center md:items-end gap-3">
              <p className="text-sm font-semibold text-white">
                Follow me
              </p>

              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white border border-white/10 transition-colors duration-300 ${social.hover}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-5 border-t border-white/10 text-center text-xs text-slate-300">
            © {new Date().getFullYear()} Mohamad Haashim. All rights reserved.
          </div>

        </div>
      </div>
    </motion.footer>
  );
}

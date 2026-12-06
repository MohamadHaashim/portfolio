
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import {
  Home,
  UserRound,
  Wrench,
  BriefcaseBusiness,
  FileText,
  Mail,
} from "lucide-react";

/* ==========================================
   GRADIENT COLOUR STAGES
========================================== */

const STAGES = [0.2, 0.49, 0.6, 0.8, 1];

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/* ==========================================
   BUILD GRADIENT BASED ON SCROLL PROGRESS
========================================== */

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

/* ==========================================
   SOCIAL LINKS
   Custom SVG icons - No Lucide brand imports
========================================== */

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/mohamad_haashim01/",
    hover:
      "bg-gradient-to-br from-[#fba85a] via-[#ed548d] to-[#833ab4]",
    path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamad-haashim-0a8807242/",
    hover: "bg-[#0A66C2]",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.05c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z",
  },
  {
    name: "GitHub",
    href: "https://github.com/MohamadHaashim",
    hover: "bg-[#24292f]",
    path: "M12 2a10 10 0 0 0-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.9.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  },
];

/* ==========================================
   FOOTER NAVIGATION
========================================== */

/* ==========================================
   SOCIAL WATER FILL ANIMATION
========================================== */

const socialButtonVariants = {
  rest: {
    y: 0,
    scale: 1,
  },
  hover: {
    y: -4,
    scale: 1.08,
    transition: {
      duration: 0.25,
    },
  },
};

const waterFillVariants = {
  rest: {
    y: "100%",
  },
  hover: {
    y: "0%",
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const LINKS = [
  {
    label: "Home",
    id: "mohamad-haashim/home",
    icon: Home,
  },
  {
    label: "About",
    id: "mohamad-haashim/about",
    icon: UserRound,
  },
  {
    label: "Skills",
    id: "mohamad-haashim/skills",
    icon: Wrench,
  },
  {
    label: "Portfolio",
    id: "mohamad-haashim/portfolio",
    icon: BriefcaseBusiness,
  },
  {
    label: "Resume",
    id: "mohamad-haashim/resume",
    icon: FileText,
  },
  {
    label: "Contact",
    id: "mohamad-haashim/contact",
    icon: Mail,
  },
];

/* ==========================================
   FOOTER COMPONENT
========================================== */

export default function Footer() {
  const ref = useRef(null);

  const reduceMotion = useReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);

  /* Footer Scroll Progress */

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  /* Update Gradient While Scrolling */

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setScrollProgress(clamp01(progress));
  });

  const gradientBackground = buildGradient(
    reduceMotion ? 1 : scrollProgress
  );

  return (
    <motion.footer
      ref={ref}
      className="
        relative isolate mt-16
        w-[100vw] left-1/2 -translate-x-1/2
        text-slate-300
      "
      style={{
        background: "var(--fg-base)",
      }}
    >
      {/* ==================================
          PROGRESSIVE GRADIENT BACKGROUND
      ================================== */}

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: gradientBackground,
        }}
        aria-hidden="true"
      />

      {/* ==================================
          FOOTER CONTENT
      ================================== */}

      <div className="relative z-10">

        {/* Top Gradient Border */}

        <div className="h-1 w-full bg-gradient-to-r from-[#fba85a] to-[#f87295]" />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">

          {/* ==================================
              FOOTER COLUMNS
          ================================== */}

          <div className="
            grid gap-8 md:grid-cols-3
            items-start text-center md:text-left
          ">

            {/* ==================================
                BRAND
            ================================== */}

            <div>
              <h3 className="
                text-2xl font-bold
                bg-gradient-to-r from-[#fba85a] to-[#f87295]
                bg-clip-text text-transparent
              ">
                Haashim
              </h3>

              <p className="
                mt-3 text-sm leading-relaxed
                text-slate-300 max-w-xs
                mx-auto md:mx-0
              ">
                Full-stack developer building responsive web and mobile
                applications with modern frontend technologies and
                reliable backend solutions.
              </p>
            </div>

            {/* ==================================
                NAVIGATION
            ================================== */}

            <nav
              aria-label="Footer navigation"
              className="
                grid grid-cols-2 sm:grid-cols-3
                gap-x-4 gap-y-4
                text-sm justify-items-center
                md:justify-items-start
              "
            >
              {LINKS.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="
                      group flex items-center gap-2
                      text-slate-300
                      hover:text-white
                      transition-all duration-300
                      hover:translate-x-1
                    "
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.8}
                      className="
                        text-[#fba85a]
                        transition-transform duration-300
                        group-hover:scale-110
                      "
                    />

                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* ==================================
                SOCIAL LINKS
            ================================== */}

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
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="hover"
        variants={socialButtonVariants}
        className="
          relative isolate
          flex h-11 w-11
          items-center justify-center
          overflow-hidden
          rounded-full
          bg-white/10
          text-white
          border border-white/10
          shadow-md
          cursor-pointer
        "
      >

        {/* Water Filling Background */}

        <motion.span
          variants={waterFillVariants}
          className="absolute inset-0 z-0"
          style={{
            background:
              social.name === "Instagram"
                ? "linear-gradient(135deg, #fba85a, #ed548d, #833ab4)"
                : social.name === "LinkedIn"
                ? "#0A66C2"
                : "#24292f",
          }}
        >

          {/* Animated Water Wave */}

          <motion.span
            className="
              absolute -top-2
              left-[-25%]
              w-[150%] h-4
              rounded-[50%]
              bg-white/40
            "
            animate={
              reduceMotion
                ? {}
                : {
                    x: ["-5%", "5%", "-5%"],
                  }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Second Wave */}

          <motion.span
            className="
              absolute -top-1
              left-[-25%]
              w-[150%] h-3
              rounded-[50%]
              bg-white/20
            "
            animate={
              reduceMotion
                ? {}
                : {
                    x: ["5%", "-5%", "5%"],
                  }
            }
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

        </motion.span>

        {/* Social Icon */}

        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="
            relative z-10
            h-5 w-5
            transition-transform duration-300
          "
          aria-hidden="true"
        >
          <path d={social.path} />
        </svg>

      </motion.a>
    ))}

  </div>
</div>

          </div>

          {/* ==================================
              COPYRIGHT
          ================================== */}

          <div className="
            mt-8 pt-5
            border-t border-white/10
            text-center text-xs text-slate-300
          ">
            © {new Date().getFullYear()} Mohamad Haashim.
            All rights reserved.
          </div>

        </div>
      </div>
    </motion.footer>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import SectionTitle from "../../app/components/SectionTitle";

import klassridelogo from "../../../public/klassridelogo.png";
import edisonawardslogo from "../../../public/Edisonawaredslogo.webp";
import provetlogo from "../../../public/provetlogo.png";
import adminportallogo from "../../../public/ADMINPORTALlogo.png";
import Image from "next/image";
// ==========================================
// ICON CDN
// ==========================================

const ICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";

// ==========================================
// PROJECT DATA
// ==========================================

const projectList = {
  // HTML & CSS
  htmlCss: [
    {
      name: "Klass Ride",
      description: "Ride booking mobile application.",
      image: klassridelogo,
    },
    {
      name: "Provet Pharma",
      description: "Veterinary pharmaceutical application.",
      image: provetlogo,
    },
    {
      name: "Edison Awards",
      description: "Public voting mobile application.",
      image: edisonawardslogo,
    },
    {
      name: "Admin Portal",
      description: "Recruitment management web application.",
      image: adminportallogo,
    },
  ],

  // React projects
  react: [
    {
      name: "Klass Ride",
      description: "Ride booking mobile application.",
      image: klassridelogo,
    },
    {
      name: "Provet Pharma",
      description: "Veterinary pharmaceutical application.",
      image: provetlogo,
    },
    {
      name: "Edison Awards",
      description: "Public voting mobile application.",
      image: edisonawardslogo,
    },
    {
      name: "Admin Portal",
      description: "Recruitment management web application.",
      image: adminportallogo,
    },
  ],

  // Tailwind CSS
  tailwind: [
    {
      name: "HS WonderNest",
      description: "Interactive mobile application.",
      // image: "/projects/hs-wondernest.png",
    },
    {
      name: "Tiny Genius",
      description: "Interactive educational application.",
      // image: "/projects/tiny-genius.png",
    },
    {
      name: "PenQueen",
      description: "Billing and business management application.",
      // image: "/projects/penqueen.png",
    },
    {
      name: "Loss Tracking",
      description: "Loss tracking management frontend.",
      // image: "/projects/loss-tracking.png",
    },
    {
      name: "Job Ticket",
      description: "Job ticket requisition frontend.",
      // image: "/projects/job-ticket.png",
    },
  ],

  // JavaScript
  javascript: [
    {
      name: "Klass Ride",
      description: "Ride booking mobile application.",
      image: klassridelogo,
    },
    {
      name: "Provet Pharma",
      description: "Veterinary pharmaceutical application.",
      image: provetlogo,
    },
    {
      name: "Edison Awards",
      description: "Public voting mobile application.",
      image: edisonawardslogo,
    },
    {
      name: "Admin Portal",
      description: "Recruitment management system.",
      image: adminportallogo,
    },
    {
      name: "Employee Attendance",
      description: "Attendance and task management.",
      // image: "/projects/employee-attendance.png",
    },
    {
      name: "Green Dart",
      description: "Construction workforce management website.",
      // image: "/projects/green-dart.png",
    },
    {
      name: "Green Dart Admin",
      description: "Dynamic portfolio content management.",
      // image: "/projects/green-dart-admin.png",
    },
  ],

  // Next.js
  nextjs: [
    {
      name: "Personal Portfolio",
      description: "Modern animated portfolio built using Next.js.",
      // image: "/projects/portfolio.png",
    },
  ],

  // Python & Django
  backend: [
    {
      name: "Loss Tracking – Backend",
      description: "Python backend APIs and loss management.",
      // image: "/projects/loss-tracking.png",
    },
    {
      name: "Job Ticket – Backend",
      description: "Django APIs, authentication and workflow management.",
      // image: "/projects/job-ticket.png",
    },
  ],

  // Firebase features
  firebase: [
    {
      name: "Push Notifications",
      description: "Firebase Cloud Messaging integration.",
      image: klassridelogo,
    },
    {
      name: "Klass Ride – Login",
      description: "Google and Facebook authentication using Firebase.",
      image: klassridelogo,
    },
  ],

  // Supabase features
  supabase: [
    {
      name: "HS WonderNest – Login",
      description: "Supabase authentication integration.",
      // image: "/projects/hs-wondernest.png",
    },
    {
      name: "Tiny Genius – Login",
      description: "Supabase authentication and user management.",
      // image: "/projects/tiny-genius.png",
    },
  ],

  // TypeScript
  typescript: [
    {
      name: "App Telemarketing",
      description: "Application development using TypeScript.",
      image: null,
      label: "AT",
    },
  ],

  // Git
  git: [
    {
      name: "Project Push & Pull",
      description: "Git version control operations.",
      image: null,
      label: "PUSH / PULL",
    },
  ],

  // GitLab
  gitlab: [
    {
      name: "Project Push & Pull",
      description: "GitLab repository management and version control.",
      image: null,
      label: "PUSH / PULL",
    },
  ],
};

// ==========================================
// SKILLS DATA
// ==========================================


const skills = [
  {
    name: "HTML",
    icon: "html5/html5-original.svg",
    level: 95,
    color: "#E34F26",
    description: "The standard markup language used to structure web pages.",
    purpose: "Builds page layouts, forms, headings, and content.",
  },
  {
    name: "CSS",
    icon: "css3/css3-original.svg",
    level: 90,
    color: "#1572B6",
    description: "A styling language used to design and customize web interfaces.",
    purpose: "Handles layouts, colors, animations, and responsive designs.",
  },
  {
    name: "React",
    icon: "react/react-original.svg",
    level: 90,
    color: "#61DAFB",
    description: "A JavaScript library for building reusable user interfaces.",
    purpose: "Creates dynamic components and interactive applications.",
  },
  {
    name: "TypeScript",
    icon: "typescript/typescript-original.svg",
    level: 75,
    color: "#3178C6",
    description: "A strongly typed programming language built on JavaScript.",
    purpose: "Improves code quality, maintainability, and error detection.",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss/tailwindcss-original.svg",
    level: 95,
    color: "#38BDF8",
    description: "A utility-first CSS framework for building modern interfaces.",
    purpose: "Creates responsive designs quickly using utility classes.",
  },
  {
    name: "JavaScript",
    icon: "javascript/javascript-original.svg",
    level: 80,
    color: "#F7DF1E",
    description: "A programming language for interactive web applications.",
    purpose: "Handles application logic, API calls, and dynamic functionality.",
  },
  {
    name: "Next.js",
    icon: "nextjs/nextjs-original.svg",
    level: 80,
    color: "#111827",
    description: "A React framework for building full-stack web applications.",
    purpose: "Provides routing, server rendering, and optimized performance.",
  },
  {
    name: "Python",
    icon: "python/python-original.svg",
    level: 60,
    color: "#3776AB",
    description: "A versatile programming language for backend development.",
    purpose: "Builds backend logic, APIs, and data-processing functionality.",
  },
  {
    name: "Firebase",
    icon: "firebase/firebase-original.svg",
    level: 75,
    color: "#FFA000",
    description: "A backend platform by Google for application development.",
    purpose: "Provides authentication, push notifications, and cloud services.",
  },
  {
    name: "Supabase",
    icon: "supabase/supabase-original.svg",
    level: 70,
    color: "#3ECF8E",
    description: "An open-source backend platform powered by PostgreSQL.",
    purpose: "Manages authentication, databases, and backend services.",
  },
  {
    name: "Django",
    icon: "django/django-plain.svg",
    level: 55,
    color: "#092E20",
    description: "A Python web framework for secure backend development.",
    purpose: "Builds REST APIs, database operations, and server-side logic.",
  },
  {
    name: "Git",
    icon: "git/git-original.svg",
    level: 80,
    color: "#F05032",
    description: "A distributed version control system.",
    purpose: "Tracks code changes and manages development history.",
  },
  {
    name: "GitLab",
    icon: "gitlab/gitlab-original.svg",
    level: 70,
    color: "#FC6D26",
    description: "A DevOps platform for collaborative software development.",
    purpose: "Manages repositories, code reviews, and project workflows.",
  },
];


// ==========================================
// PROFICIENCY LABEL
// ==========================================

function levelLabel(level) {
  if (level >= 90) return "Expert";
  if (level >= 75) return "Advanced";
  if (level >= 60) return "Proficient";
  return "Intermediate";
}

// ==========================================
// CIRCULAR PROGRESS
// ==========================================

function CircularProgress({ level, color }) {
  return (
    <div
      className="relative flex items-center justify-center rounded-full shrink-0"
      style={{
        width: 88,
        height: 88,
        background: `conic-gradient(${color} ${level}%, #e5e7eb ${level}%)`,
      }}
    >
      <div className="absolute inset-[6px] rounded-full bg-white flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-gray-800">
          {level}%
        </span>

        <span className="text-[8px] font-semibold uppercase tracking-wider text-gray-400">
          Skill level
        </span>
      </div>
    </div>
  );
}

// ==========================================
// PROJECT TOOLTIP CARD
// ==========================================



function ProjectItem({ project, index, color }) {
  return (
    <div className="group relative grid grid-col-12 mt-10 flex justify-center">
      {/* Project Logo */}
      <div
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl bg-white p-2 shadow-md transition-all duration-300 hover:scale-110 hover:shadow-lg"
        style={{
          border: `1px solid ${color}30`,
        }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            width={32}
            height={32}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-[9px] font-bold text-gray-700">
            {project.label || "Project"}
          </span>
        )}
      </div>

      {/* Project Name Tooltip */}
      <div className="pointer-events-none absolute bottom-full left-1/2 z-[9999] mb-2 w-40 -translate-x-1/2 translate-y-2 rounded-lg bg-gray-900 px-3 py-2 text-center text-white opacity-0 shadow-2xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
  <p className="text-xs font-semibold">
    {project.name}
  </p>

  {project.description && (
    <p className="mt-1 text-[10px] leading-relaxed text-gray-300">
      {project.description}
    </p>
  )}

  <div className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-gray-900" />
</div>
    </div>
  );
}



// ==========================================
// SKILL CARD WITH 3D FLIP
// ==========================================


function SkillCard({ s, i, isVisible }) {
  const reduceMotion = useReducedMotion();
  const [broken, setBroken] = useState(false);

  return (
    <motion.div
      className="group relative w-full min-w-0 min-h-[260px] rounded-2xl"
      initial={false}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20,
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 0.7,
              delay: i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -5,
              transition: { duration: 0.25 },
            }
      }
    >
      <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 pb-16 sm:p-5 sm:pb-16 lg:pb-5 shadow-lg transition-shadow duration-300 group-hover:shadow-xl">

        {/* TOP ACCENT */}
        <span
          className="absolute top-0 left-0 h-1.5 w-full"
          style={{ backgroundColor: s.color }}
        />

        {/* TECHNOLOGY HEADER */}
        <div className="mt-2 flex items-center justify-between gap-2">

          <div className="flex min-w-0 items-center gap-3">

            {/* TECHNOLOGY ICON */}
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: `${s.color}1A`,
              }}
            >
              {broken ? (
                <span
                  className="text-xl font-bold"
                  style={{ color: s.color }}
                >
                  {s.name[0]}
                </span>
              ) : (
                <img
                  src={ICON + s.icon}
                  alt={s.name}
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  onError={() => setBroken(true)}
                  className="h-8 w-8 object-contain"
                />
              )}
            </div>

            {/* TECHNOLOGY NAME */}
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-gray-800 break-words">
                {s.name}
              </h3>

              <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                {levelLabel(s.level)}
              </p>
            </div>
          </div>

          {/* SKILL PERCENTAGE */}
          <span
            className="shrink-0 text-sm font-bold"
            style={{ color: s.color }}
          >
            {s.level}%
          </span>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-5">
          <p className="text-xs sm:text-sm font-semibold text-gray-700">
            About this technology
          </p>

          <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-gray-500">
            {s.description}
          </p>
        </div>

        {/* PURPOSE */}
        <div className="mt-4">
          <p className="text-xs sm:text-sm font-semibold text-gray-700">
            Purpose
          </p>

          <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-gray-500">
            {s.purpose}
          </p>
        </div>

        {/* PROFICIENCY */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-widest text-gray-400">
              Proficiency
            </span>

            <span
              className="text-[10px] font-bold"
              style={{ color: s.color }}
            >
              {s.level}%
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <motion.div
              initial={{ width: "0%" }}
              animate={{
                width: isVisible ? `${s.level}%` : "0%",
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.1,
                      delay: i * 0.06 + 0.2,
                      ease: "easeOut",
                    }
              }
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(to right, ${s.color}, #f87295)`,
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}


// ==========================================
// MAIN SKILLS SECTION
// ==========================================

export default function Skills() {
  const sectionRef = useRef(null);

  // The section is very tall on phones (1-2 columns), so a 15% threshold may
  // never be met on a short screen; use "some" below the desktop breakpoint.
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const isVisible = useInView(sectionRef, {
    amount: compact ? "some" : 0.15,
    once: false,
  });

  return (
    <section
      ref={sectionRef}
      className="w-full max-w-full py-12"
    >
      <SectionTitle title="Skills" />

      <div className="grid grid-cols-1 min-[480px]:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-8 items-stretch">
        {skills.map((s, i) => (
          <SkillCard
            key={s.name}
            s={s}
            i={i}
            isVisible={isVisible}
          />
        ))}
      </div>
    </section>
  );
}

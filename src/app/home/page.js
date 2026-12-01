
"use client";

import { motion, animate, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import heroBg from "../../../public/homebg.png";

/* Developer roles */
const ROLES = [
  "Full Stack Developer",
  "React & Next.js Developer",
  "Django Backend Developer",
  "React Native Developer",
];

/* Career start date: February 2024 */
const CAREER_START_DATE = new Date(2024, 1, 1);

/* Calculate completed years dynamically */
function getExperienceYears() {
  const today = new Date();

  let years = today.getFullYear() - CAREER_START_DATE.getFullYear();

  const hasCompletedAnniversary =
    today.getMonth() > CAREER_START_DATE.getMonth() ||
    (today.getMonth() === CAREER_START_DATE.getMonth() &&
      today.getDate() >= CAREER_START_DATE.getDate());

  if (!hasCompletedAnniversary) {
    years--;
  }

  return Math.max(0, years);
}

/* Statistics */
const STATS = [
  {
    value: getExperienceYears(),
    suffix: "+",
    label: "Years Experience",
  },
  {
    value: 12,
    suffix: "+",
    label: "Projects Delivered",
  },
  {
    value: 13,
    suffix: "",
    label: "Technologies",
  },
];

/* Typewriter effect */
function useTypewriter(words) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = words[index];
    let timer;

    if (!deleting && text === full) {
      timer = setTimeout(() => setDeleting(true), 1400);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timer = setTimeout(
        () =>
          setText(
            full.slice(0, text.length + (deleting ? -1 : 1))
          ),
        deleting ? 35 : 75
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

/* Animated counter */
function AnimatedCounter({ value, suffix = "", start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        setCount(Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [start, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

/* Motion variants */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function HomeSection() {
  const role = useTypewriter(ROLES);

  /* Start counters when statistics become visible */
  const statsRef = useRef(null);

  const statsVisible = useInView(statsRef, {
    once: true,
    amount: 0.5,
  });

  return (
    <div className="relative -mt-20 w-[100vw] left-1/2 -translate-x-1/2 min-h-[100svh] overflow-hidden flex items-end md:items-center">

      {/* Background image */}
      <motion.div
        className="absolute inset-0 origin-[40%_44%]"
        initial={{ scale: 1.25 }}
        animate={{ scale: 1.15 }}
        transition={{
          duration: 2.5,
          ease: "easeOut",
        }}
      >
        <Image
          src={heroBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[55%_center] md:object-center"
        />
      </motion.div>

      {/* Readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-slate-950/10 md:bg-gradient-to-r md:from-slate-950/90 md:via-slate-950/60 md:to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pl-3 pr-5 sm:pl-5 sm:pr-8 lg:pl-8 lg:pr-12 pt-28 pb-12 md:py-28">

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full md:w-3/5 lg:w-1/2 flex flex-col items-start text-left mr-auto"
        >

          {/* Availability badge */}
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs sm:text-sm font-medium text-white border border-white/20"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>

            Open to new opportunities
          </motion.span>

          {/* Main heading */}
          <motion.h1
            variants={item}
            className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent">
              Haashim
            </span>{" "}
            <motion.span
              className="inline-block origin-[70%_70%]"
              animate={{
                rotate: [0, 18, -8, 18, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              👋
            </motion.span>
          </motion.h1>

          {/* Animated role */}
          <motion.p
            variants={item}
            className="mt-4 min-h-8 text-lg sm:text-2xl font-semibold text-slate-100"
          >
            {role}
            <span className="ml-0.5 inline-block w-[2px] h-6 align-middle bg-[#f87295] animate-pulse" />
          </motion.p>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-4 max-w-md text-sm sm:text-base text-slate-300 leading-relaxed"
          >
            I build modern, scalable and responsive web and mobile
            applications. From beautiful frontend interfaces to powerful
            backend systems, I work with React, Next.js, Django,
            REST APIs and databases to deliver complete digital solutions.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#mohamad-haashim/portfolio"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#fba85a] to-[#f87295] px-6 py-3 font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              View My Work

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#mohamad-haashim/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur px-6 py-3 font-semibold text-white border border-white/30 hover:bg-white/20 hover:scale-105 transition-all duration-300"
            >
              <Mail size={18} className="text-[#fba85a]" />
              Contact Me
            </a>
          </motion.div>

          {/* Animated statistics */}
          <motion.div
            ref={statsRef}
            variants={item}
            className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-md"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 px-3 py-3"
              >
                <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    start={statsVisible}
                  />
                </p>

                <p className="text-[11px] sm:text-xs text-slate-300 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}

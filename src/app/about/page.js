
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  User,
  Phone,
  Calendar,
  Mail,
  Briefcase,
  Flag,
  UserRound,
  FileText,
} from "lucide-react";

import SectionTitle from "../../app/components/SectionTitle";

/* ==========================================
   PROFILE DETAILS
========================================== */

const PROFILE = {
  name: "Mohamad Haashim",
  phone: "+91 7639745337",
  age: "26",
  email: "mohamadhaashim006@gmail.com",
  occupation: "Frontend Developer",
  nationality: "Indian",
  signature: "Haashim",
};

/* ==========================================
   BACKGROUND SETTINGS
========================================== */

const CUSTOM_BACKGROUND = "";

/* ==========================================
   AUTO TAB SWITCH
========================================== */

const AUTO_SWITCH_MS = 10000;

/* ==========================================
   TABS
========================================== */

const TABS = [
  { id: "overview", label: "Overview", icon: FileText },
  { id: "personal", label: "Personal", icon: UserRound },
];

/* ==========================================
   PERSONAL INFORMATION
========================================== */

const INFO = [
  { label: "Name", value: PROFILE.name, icon: User },
  { label: "Phone", value: PROFILE.phone, icon: Phone },
  { label: "Age", value: PROFILE.age, icon: Calendar },
  { label: "Email", value: PROFILE.email, icon: Mail },
  { label: "Occupation", value: PROFILE.occupation, icon: Briefcase },
  { label: "Nationality", value: PROFILE.nationality, icon: Flag },
];

/* ==========================================
   SUBTLE GLASS STYLES
========================================== */

const glassPanelStyle = {
  background: "rgba(255,255,255,0.14)",
  backdropFilter: "blur(4px) saturate(110%)",
  WebkitBackdropFilter: "blur(4px) saturate(110%)",
  border: "1px solid rgba(255,255,255,0.38)",
  boxShadow:
    "0 6px 20px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.3)",
};

const tabGlassStyle = {
  background: "rgba(255,255,255,0.20)",
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
  border: "1px solid rgba(255,255,255,0.4)",
};

/* ==========================================
   ABOUT SECTION
========================================== */

export default function AboutSection({ compact = false }) {
  const [tab, setTab] = useState("overview");
  const [manualTick, setManualTick] = useState(0);

  /* AUTO TAB SWITCH */

  useEffect(() => {
    const timer = setTimeout(() => {
      setTab((current) =>
        current === "overview" ? "personal" : "overview"
      );
    }, AUTO_SWITCH_MS);

    return () => clearTimeout(timer);
  }, [tab, manualTick]);

  /* MANUAL TAB SWITCH */

  const selectTab = (id) => {
    setTab(id);
    setManualTick((n) => n + 1);
  };

  return (
    <section
      className={`
        relative w-full max-w-5xl mx-auto
        px-4 sm:px-6 md:px-10 lg:px-16
        space-y-3 sm:space-y-4
        h-auto min-h-0
        overflow-visible
        ${compact ? "py-0" : "py-4 sm:py-6"}
      `}
    >

      {/* ==================================
          SECTION TITLE
      ================================== */}

      <SectionTitle title="About Me" />

      {/* ==================================
          GLASS TAB NAVIGATION
      ================================== */}

      <div
        role="tablist"
        aria-label="About me"
        className="
          relative flex items-center gap-2
          w-full sm:w-fit
          rounded-2xl p-1
        "
        style={tabGlassStyle}
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;

          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`about-panel-${t.id}`}
              onClick={() => selectTab(t.id)}
              className={`
                relative flex flex-1 sm:flex-none
                items-center justify-center gap-2
                whitespace-nowrap rounded-xl
                px-4 sm:px-6 py-2.5
                text-sm font-semibold
                cursor-pointer transition-colors
                ${
                  active
                    ? "text-[#d94f7b]"
                    : "text-gray-800 hover:bg-white/20"
                }
              `}
            >
              {active && (
                <motion.span
                  layoutId="about-glass-tab"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.58)",
                    border: "1px solid rgba(255,255,255,0.65)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}

              <span className="relative z-10 flex items-center gap-2">
                <Icon size={16} />
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ==================================
          MAIN GLASS CONTENT PANEL
          No fixed height
          No internal scrolling
      ================================== */}

      <div
        className="
          relative w-full
          h-auto min-h-0
          rounded-2xl sm:rounded-[24px]
          overflow-visible
        "
        style={{
          ...glassPanelStyle,
          backgroundImage: CUSTOM_BACKGROUND
            ? `url("${CUSTOM_BACKGROUND}")`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        {/* SUBTLE GLASS REFLECTION */}

        <div
          aria-hidden="true"
          className="
            absolute inset-0
            rounded-2xl sm:rounded-[24px]
            pointer-events-none
            bg-gradient-to-br
            from-white/15 via-transparent to-white/5
          "
        />

        {/* CONTENT */}

        <div
          className="
            relative z-10
            h-auto min-h-0
            p-3 sm:p-4 md:p-5
            text-gray-950
          "
        >
          <AnimatePresence mode="wait">

            <motion.div
              key={tab}
              id={`about-panel-${tab}`}
              role="tabpanel"
              className="
                w-full h-auto min-h-0
                overflow-visible
              "
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >

              {/* ==================================
                  OVERVIEW TAB
              ================================== */}

              {tab === "overview" && (
                <div className="
                  w-full h-auto
                  py-2 sm:py-3
                ">

                  {/* SECTION LABEL */}

                  <div
                    className="
                      inline-flex items-center gap-2
                      rounded-full px-3 py-1.5 mb-3
                      border border-white/50
                      bg-white/25 shadow-sm
                    "
                  >
                    <span className="
                      w-2 h-2 rounded-full
                      bg-emerald-500
                    " />

                    <span className="
                      text-xs font-semibold text-gray-900
                    ">
                      About Me
                    </span>
                  </div>

                  {/* DESCRIPTION */}

                 
                  <p
                    className="
                      text-sm sm:text-base md:text-lg
                      leading-6 sm:leading-7
                      text-gray-950 font-medium
                      text-left sm:text-justify
                      [overflow-wrap:anywhere]
                    "
                  >
                    I'm{" "}
                    <strong className="font-bold">
                      {PROFILE.name}
                    </strong>
                    , a passionate{" "}
                    <strong className="font-bold">
                      Full Stack Developer
                    </strong>
                    {" "}with experience in building modern web and mobile applications
                    using{" "}
                    <strong className="font-bold">
                      React.js, React Native, Next.js, and Tailwind CSS
                    </strong>
                    . I also work with backend technologies like{" "}
                    <strong className="font-bold">
                      Python, Django, and REST APIs
                    </strong>
                    , focusing on developing scalable applications, efficient backend
                    solutions, and seamless user experiences.
                  </p>


                </div>
              )}

              {/* ==================================
                  PERSONAL TAB
              ================================== */}

              {tab === "personal" && (
                <div className="
                  flex flex-col
                  gap-1.5
                  h-auto min-h-0
                  overflow-visible
                ">

                  {/* PERSONAL INFORMATION */}

                  <dl className="
                    grid grid-cols-1
                    sm:grid-cols-2
                    gap-x-4 md:gap-x-6
                    h-auto
                  ">

                    {INFO.map((row, i) => {
                      const Icon = row.icon;

                      return (
                        <motion.div
                          key={row.label}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="
                            flex items-center justify-between
                            gap-2 min-w-0
                            border-b border-white/40
                            py-1.5
                          "
                        >

                          {/* LABEL */}

                          <dt className="
                            flex min-w-0 items-center gap-2
                            text-xs sm:text-sm
                            font-medium text-gray-900
                          ">

                            <span className="
                              flex items-center justify-center
                              w-7 h-7 shrink-0
                              rounded-lg
                              border border-white/50
                              bg-white/25
                            ">
                              <Icon
                                size={14}
                                className="text-[#d94f7b]"
                              />
                            </span>

                            <span>
                              {row.label}
                            </span>

                          </dt>

                          {/* VALUE */}

                          <dd className="
                            min-w-0 text-right
                            text-xs sm:text-sm
                            font-bold text-gray-950
                            [overflow-wrap:anywhere]
                          ">
                            {row.value}
                          </dd>

                        </motion.div>
                      );
                    })}

                  </dl>

                  {/* ==================================
                      SIGNATURE SECTION
                  ================================== */}

                  <div className="
                    flex items-center justify-between
                    gap-2 pt-2
                    border-t border-white/40
                  ">

                    {/* NAME */}

                    <div className="min-w-0">

                      <p className="
                        text-xs sm:text-sm
                        font-bold text-gray-950
                      ">
                        {PROFILE.name}
                      </p>

                      <p className="
                        text-[11px] sm:text-xs
                        text-gray-800 mt-0.5
                      ">
                        {PROFILE.occupation}
                      </p>

                    </div>

                    {/* SIGNATURE */}

                    <div className="
                      flex flex-col items-end shrink-0
                    ">

                      <motion.div
                        initial={{
                          clipPath: "inset(0 100% 0 0)",
                        }}
                        animate={{
                          clipPath: "inset(0 0% 0 0)",
                        }}
                        transition={{
                          duration: 1.5,
                          ease: "easeInOut",
                        }}
                        style={{
                          fontFamily:
                            "'Brush Script MT','Segoe Script','Snell Roundhand',cursive",
                        }}
                        className="
                          px-1
                          text-3xl sm:text-4xl
                          bg-gradient-to-r
                          from-[#fba85a] to-[#f87295]
                          bg-clip-text text-transparent
                        "
                      >
                        {PROFILE.signature}
                      </motion.div>

                      {/* SIGNATURE UNDERLINE */}

                      <svg
                        viewBox="0 0 240 20"
                        className="w-24 sm:w-36 text-[#e45c83]"
                      >
                        <motion.path
                          d="M4 12 C 50 2, 90 20, 140 10 S 210 6, 236 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 1,
                            delay: 0.5,
                          }}
                        />
                      </svg>

                    </div>

                  </div>

                </div>
              )}

            </motion.div>

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

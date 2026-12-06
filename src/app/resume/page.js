
"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "../../app/components/SectionTitle";
import Image from "next/image";
import { Astroid, Download } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
} from "framer-motion";

import klassridelogo from "../../../public/klassridelogo.png";
import edisonawardslogo from "../../../public/Edisonawaredslogo.webp";
import provetlogo from "../../../public/provetlogo.png";
import Adsautomationlogo from "../../../public/ADSAUTOMATION.png";
import adminportallogo from "../../../public/ADMINPORTALlogo.png";
import { withBase } from "../../lib/basePath";
// import mohdhaashim from "../../../public/Mohamad_Haashim_01.pdf"

/* Resume PDF */
const RESUME_FILE = withBase("/Mohamad_Haashim_01.pdf");
const RESUME_DOWNLOAD_NAME = "Mohamad-Haashim-Resume.pdf";

export default function Resume() {
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [dotPositions, setDotPositions] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  // Resume download visibility
  const [showDownload, setShowDownload] = useState(false);
// Motion value (not state): updating it while scrolling moves the button
  // without re-rendering the whole Resume section on every scroll event.
  const downloadTop = useMotionValue(120);

  // References
  const resumeSectionRef = useRef(null);
  const sectionRefs = useRef([]);

  const studies = [
    {
      title: "White House",
      location: "Chennai",
      year: "2026 - Present",
      desc1:
        "Building and maintaining responsive web applications using React, Next.js and Tailwind CSS.",
      desc2:
        "Collaborating with designers and backend developers to deliver polished, high-performance features.",
      desc3:
        "Writing clean, reusable component code and reviewing work with the team.",
      desc4:
        "Taking ownership of frontend modules from planning through deployment.",
      video: "/hermon-solution-video.mp4",
    },
    {
      title: "Hermon Solution",
      location: "Chennai",
      year: "2024 - 2026",
      desc1:
        "Developed and maintained scalable web and mobile applications.",
      desc2:
        "Led the development of major projects including Klass Ride, Provet Pharma, Edison Awards, and Green Dart.",
      desc3:
        "Participated in project planning, requirement analysis, testing, and deployment activities.",
      desc4:
        "Played a key role in team projects by developing core modules and integrating critical features.",
      desc5:
        "Led trainee developers and provided technical guidance.",
      video: "/hermon-solution-video.mp4",
      project: [
        Adsautomationlogo,
        klassridelogo,
        provetlogo,
        edisonawardslogo,
      ],
    },
    {
      title: "Bright UI Technologies",
      location: "Coimbatore",
      year: "2023 - 2024",
      desc1:
        "Learned React.js basics, including components, hooks, state management, routing, and CRUD operations.",
      desc2:
        "Worked on a real-world Admin Portal project under the guidance of senior developers.",
      desc3:
        "Contributed to responsive UI development, CRUD features, and API integration.",
      desc4:
        "Gained strong React.js fundamentals, teamwork experience, and software development best practices.",
      desc5:
        "Built a strong foundation in React.js and real-world web development.",
      video: "/hermon-solution-video.mp4",
      project: [adminportallogo],
    },
    {
      title: "Master of Computer Application",
      location: "Annai College",
      year: "2023",
      desc1:
        "Expanded my knowledge of advanced programming concepts and software development practices.",
      desc2:
        "Strengthened my understanding of databases, networking, and modern web technologies.",
      desc3:
        "Improved analytical thinking, debugging, and problem-solving skills through practical projects.",
      desc4:
        "Worked on academic research, team projects, and real-world case studies.",
      desc5:
        "Took part in college activities, building teamwork and leadership skills.",
      video: "/hermon-solution-video.mp4",
    },
    {
      title: "Bachelor's Degree",
      location: "Annai College",
      year: "2021",
      desc1:
        "Started my journey in Computer Science and software development.",
      desc2:
        "Learned programming fundamentals, database management, HTML, CSS, and web technologies.",
      desc3:
        "Gained knowledge of sessions, authentication, and database relationships.",
      desc4:
        "Developed logical thinking through coding exercises, practical assignments, and mini projects.",
      video: "/hermon-solution-video.mp4",
    },
  ];

  // --------------------------------------------------
  // Resume section visibility - Download button
  // --------------------------------------------------

 useEffect(() => {
  const section = resumeSectionRef.current;

  if (!section) return;

  const updateDownloadPosition = () => {
    const rect = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Show only while Resume section is visible
    const visible =
      rect.bottom > 0 && rect.top < viewportHeight;

    setShowDownload(visible);

    if (!visible) return;

    // Calculate Resume scroll progress
    const totalScroll = rect.height - viewportHeight;

    const progress =
      totalScroll > 0
        ? Math.min(
            1,
            Math.max(0, -rect.top / totalScroll)
          )
        : 0;

    // Move button from top to bottom
    const minTop = 200;
    // Never let maxTop fall below minTop (short / landscape screens)
    const maxTop = Math.max(minTop, viewportHeight - 200);

    downloadTop.set(
      minTop + progress * (maxTop - minTop)
    );
  };

  // At most one measurement per frame, no matter how many scroll events fire
  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      updateDownloadPosition();
    });
  };

  updateDownloadPosition();

  window.addEventListener("scroll", onScroll, {
    passive: true,
  });

  window.addEventListener("resize", onScroll, {
    passive: true,
  });

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}, [downloadTop]);

  // --------------------------------------------------
  // Only decode/play videos while they are on screen
  // --------------------------------------------------

  useEffect(() => {
    const section = resumeSectionRef.current;

    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play?.()?.catch?.(() => {});
          } else {
            video.pause?.();
          }
        });
      },
      { rootMargin: "100px 0px" }
    );

    section.querySelectorAll("video").forEach((v) => observer.observe(v));

    return () => observer.disconnect();
  }, [isMobile, isTablet]);

  // --------------------------------------------------
  // Timeline dot positions
  // --------------------------------------------------

  useEffect(() => {
    const measure = () => {
      const positions = sectionRefs.current.map((el) => {
        if (!el) return 0;

        return el.offsetTop + el.offsetHeight / 2;
      });

      setDotPositions(positions);
    };

    measure();

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(measure);
    });

    sectionRefs.current.forEach((el) => {
      if (el) resizeObserver.observe(el);
    });

    window.addEventListener("resize", measure);

    const timeout = setTimeout(() => {
      measure();
    }, 500);

    return () => {
      clearTimeout(timeout);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [studies.length]);

  // --------------------------------------------------
  // Responsive screen detection
  // --------------------------------------------------

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
    };

    update();

    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("resize", update);
    };
  }, []);

  // --------------------------------------------------
  // Active timeline section detection
  // --------------------------------------------------

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);


  return (
    <section
      ref={resumeSectionRef}
      className={`relative py-20 ${
        isMobile ? "isolate" : ""
      }`}
    >
      {/* -------------------------------------------
          Mobile: Resume video background
      -------------------------------------------- */}

      {isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-[100vw] -translate-x-1/2"
        >
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-slate-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
              aria-hidden="true"
            >
              <source
                src={withBase(studies[0]?.video || "")}
                type="video/mp4"
              />
            </video>

            <div className="absolute inset-0 bg-slate-950/70 pointer-events-none" />
          </div>
        </div>
      )}

      <SectionTitle title="Resume" light={isMobile} />

      <div className="relative h-full max-w-7xl mx-auto px-3 sm:px-6 xl:px-8">

        {/* Route Line */}

        <div className="absolute top-0 bottom-0 -translate-x-1/2 left-4 lg:left-1/2">
          <div className="w-1.5 sm:w-2 h-full rounded-full bg-gradient-to-b from-[#fba85a] to-[#f87295]" />
        </div>

        {/* Moving Dot */}

        <div
          className="absolute -translate-x-1/2 z-50 transition-all duration-700 ease-in-out left-4 lg:left-1/2"
          style={{
            top: `${dotPositions[activeIndex] ?? 0}px`,
          }}
        >
          <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-gradient-to-r from-[#fba85a] to-[#f87295] border-4 border-white shadow-[0_0_30px_rgba(248,114,149,0.7)]" />
        </div>

        {/* -------------------------------------------
            Resume Timeline
        -------------------------------------------- */}

        {studies.map((study, index) => (
          <div
            key={index}
            data-index={index}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className={`relative ${
              isMobile
                ? "py-10 pl-8"
                : isTablet
                ? "py-12 pl-12"
                : "py-16"
            }`}
          >
            {/* ======================================
                MOBILE VIEW
            ======================================= */}

            {isMobile ? (
              <div
                className={`w-full h-full rounded-3xl bg-slate-900/70 backdrop-blur-md border border-white/15 shadow-xl p-4 sm:p-6 transition-all duration-1000 ${
                  activeIndex === index
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-40 scale-95 translate-y-4"
                }`}
              >
                {/* Card Header */}

                <div className="grid grid-cols-2 items-start gap-2">
                  <div className="min-w-0">
                    <h3 className="text-base font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent break-words">
                      {study.title}
                    </h3>
                  </div>

                  <div className="text-end min-w-0">
                    <p className="text-gray-200 text-xs break-words">
                      {study.location}
                    </p>
                    <p className="text-xs text-gray-300">
                      {study.year}
                    </p>
                  </div>
                </div>

                {/* Descriptions */}

                <ul className="mt-3 space-y-2">
                  {[
                    study.desc1,
                    study.desc2,
                    study.desc3,
                    study.desc4,
                    study.desc5,
                  ]
                    .filter(Boolean)
                    .map((desc, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-gray-200 text-xs sm:text-sm leading-relaxed"
                      >
                        <Astroid
                          size={12}
                          className="mt-0.5 text-[#f87295] flex-shrink-0"
                        />
                        <span>{desc}</span>
                      </li>
                    ))}
                </ul>

                {/* Projects */}

                {study.project?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-gray-100 mb-2">
                      Projects
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {study.project.map((logo, idx) => (
                        <div
                          key={idx}
                          className="p-2 rounded-xl bg-white shadow-md hover:scale-110 transition-all duration-300"
                        >
                          <Image
                            src={logo}
                            alt={`Project ${idx + 1}`}
                            width={24}
                            height={24}
                            className="object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            ) : isTablet ? (

              /* ======================================
                  TABLET VIEW
              ======================================= */

              <div className="flex flex-col items-center gap-8">
                <div
                  className={`w-full rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-6 transition-all duration-1000 ${
                    activeIndex === index
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-40 scale-95 translate-y-4"
                  }`}
                >
                  <div className="grid grid-cols-2 items-start">
                    <h3 className="pr-2 text-xl font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent break-words">
                      {study.title}
                    </h3>

                    <div className="text-end">
                      <p className="text-gray-700 text-sm break-words">
                        {study.location}
                      </p>
                      <p className="text-xs text-gray-500">
                        {study.year}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {[
                      study.desc1,
                      study.desc2,
                      study.desc3,
                      study.desc4,
                      study.desc5,
                    ]
                      .filter(Boolean)
                      .map((desc, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-gray-600 text-sm leading-relaxed"
                        >
                          <Astroid
                            size={14}
                            className="mt-1 text-[#f87295] flex-shrink-0"
                          />
                          <span>{desc}</span>
                        </li>
                      ))}
                  </ul>

                  {study.project?.length > 0 && (
                    <div className="mt-5">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Projects
                      </h4>

                      <div className="flex flex-wrap gap-3">
                        {study.project.map((logo, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-xl bg-white shadow-md hover:scale-110 transition-all duration-500"
                          >
                            <Image
                              src={logo}
                              alt={`Project ${idx + 1}`}
                              width={28}
                              height={28}
                              className="object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tablet Video */}

                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`rounded-3xl float-avatar transition-all duration-1000 w-full max-w-[380px] ${
                    activeIndex === index
                      ? "opacity-100 scale-100"
                      : "opacity-20 scale-75"
                  }`}
                  style={{
                    filter:
                      activeIndex === index
                        ? "drop-shadow(0 25px 40px rgba(0,0,0,0.25))"
                        : "none",
                  }}
                >
                  <source src={withBase(study.video)} type="video/mp4" />
                </video>
              </div>

            ) : (

              /* ======================================
                  LAPTOP / DESKTOP VIEW
              ======================================= */

              <div
                className={`flex items-center gap-30 lg:gap-16 min-[1150px]:gap-40 xl:gap-50 ${
                  index % 2 === 0
                    ? "flex-row"
                    : "flex-row-reverse"
                }`}
              >
                {/* Details Card */}

                <div
                  className={`flex-1 min-w-0 rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-6 lg:p-8 transition-all duration-1000 ${
                    activeIndex === index
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-40 scale-90 translate-y-6"
                  }`}
                >
                  <div className="grid grid-cols-2 items-start">
                    <div className="pr-2 min-w-0">
                      <h3 className="text-lg lg:text-xl xl:text-2xl font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent break-words">
                        {study.title}
                      </h3>
                    </div>

                    <div className="text-end min-w-0">
                      <p className="text-gray-700 text-sm lg:text-base break-words">
                        {study.location}
                      </p>
                      <p className="text-xs lg:text-sm text-gray-500">
                        {study.year}
                      </p>
                    </div>
                  </div>

                  {/* Descriptions */}

                  <ul className="mt-4 space-y-2 lg:space-y-3">
                    {[
                      study.desc1,
                      study.desc2,
                      study.desc3,
                      study.desc4,
                      study.desc5,
                    ]
                      .filter(Boolean)
                      .map((desc, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 lg:gap-3 text-gray-600 text-sm lg:text-base leading-relaxed"
                        >
                          <Astroid
                            size={14}
                            className="mt-1 text-[#f87295] flex-shrink-0"
                          />
                          <span>{desc}</span>
                        </li>
                      ))}
                  </ul>

                  {/* Projects */}

                  {study.project?.length > 0 && (
                    <div className="mt-5 lg:mt-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Projects
                      </h4>

                      <div className="flex flex-wrap gap-2 lg:gap-3">
                        {study.project.map((logo, idx) => (
                          <div
                            key={idx}
                            className="p-2 lg:p-3 rounded-xl bg-white shadow-md hover:scale-125 transition-all duration-700"
                          >
                            <Image
                              src={logo}
                              alt={`Project ${idx + 1}`}
                              width={28}
                              height={28}
                              className="object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Center Spacer */}

                <div className="hidden xl:block xl:w-[80px] flex-shrink-0" />

                {/* Desktop Video */}

                <div className="flex-1 min-w-0 flex justify-center">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={`rounded-3xl float-avatar transition-all duration-1000 w-full max-w-[450px] md:max-w-[390px] lg:max-w-[420px] xl:max-w-[500px] mb-6 ${
                      activeIndex === index
                        ? "opacity-100 scale-100"
                        : "opacity-20 scale-75"
                    }`}
                    style={{
                      filter:
                        activeIndex === index
                          ? "drop-shadow(0 25px 40px rgba(0,0,0,0.25))"
                          : "none",
                    }}
                  >
                    <source src={withBase(study.video)} type="video/mp4" />
                  </video>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* -------------------------------------------
          Floating Download Resume Button
          Visible only inside Resume section
      -------------------------------------------- */}

     
<AnimatePresence>
  {showDownload && (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25 }}
      className="fixed right-4 sm:right-6 lg:right-10 z-[100]"
      style={{
        top: downloadTop,
        transform: "translateY(-50%)",
      }}
    >
      <a
        href={RESUME_FILE}
        download={RESUME_DOWNLOAD_NAME}
        aria-label="Download resume"
        title="Download resume"
        className="group flex flex-col items-center gap-2"
      >
        {/* Animated circular button */}
        <span
          className="
            relative flex h-12 w-12 sm:h-14 sm:w-14
            items-center justify-center
            rounded-full overflow-hidden
            border border-white/30
            bg-gradient-to-br from-[#fba85a] to-[#f87295]
            shadow-[0_10px_30px_rgba(248,114,149,0.45)]
            transition-transform duration-300
            group-hover:scale-110
          "
        >
          {/* Liquid fill */}
          <span
            className="
              absolute inset-0 top-full
              bg-gradient-to-t
              from-[#fba85a]
              via-[#f87295]
              to-[#fba85a]
              transition-[top] duration-700
              ease-in-out
              group-hover:top-0
            "
          />

          {/* Wave effect */}
          <span
            className="
              absolute -left-1/2 top-full
              h-5 w-[200%]
              rounded-[45%]
              bg-white/35
              opacity-0
              transition-all duration-700
              group-hover:top-[-5px]
              group-hover:opacity-100
              group-hover:animate-[liquidWave_2s_linear_infinite]
            "
          />

          {/* Download icon */}
          <Download
            size={24}
            className="
              relative z-10 text-white
              transition-transform duration-500
              group-hover:translate-y-1
              group-hover:scale-110
            "
          />
        </span>

        {/* Button label */}
        <span
          className="
            text-[10px] sm:text-xs
            font-semibold
            text-gray-700 dark:text-white
            whitespace-nowrap
            transition-colors duration-300
            group-hover:text-[#f87295]
          "
        >
          Download CV
        </span>
      </a>
    </motion.div>
  )}
</AnimatePresence>

    </section>
  );
}

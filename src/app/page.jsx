
"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";

import { useState, useEffect, useRef, memo } from "react";
import { ArrowUp } from "lucide-react";

import SmoothScroll from "../app/components/smoothscrolling";
import HomeSection from "../app/home/page";
import AboutSection from "../app/about/page";
import PortfolioSection from "../app/portfolio/page";
import SkillsSection from "../app/skills/page";
import ResumeSection from "../app/resume/page";
import ContactSection from "../app/contact/page";
import Footer from "../app/components/footer";

import homeBg from "../../public/homebg1.png";

const FRAME_WIDTH = 900;
const PROGRESS_RING = 2 * Math.PI * 45;

/* ==========================================
   MEMOIZED SECTIONS
========================================== */

const Home = memo(HomeSection);
const About = memo(AboutSection);
const Skills = memo(SkillsSection);
const Portfolio = memo(PortfolioSection);
const Resume = memo(ResumeSection);
const Contact = memo(ContactSection);
const PageFooter = memo(Footer);

/* ==========================================
   SCROLL EXIT ANIMATION
========================================== */

function ScrollExit({ children, distance = 40 }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end 0.8", "end 0.3"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={
        reduceMotion
          ? undefined
          : {
              opacity,
              y,
            }
      }
    >
      {children}
    </motion.div>
  );
}

/* ==========================================
   TABLET CLOCK
========================================== */

function TabletClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");

      const ampm = hours >= 12 ? "PM" : "AM";

      hours = hours % 12 || 12;

      setTime(
        `${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return <span>{time}</span>;
}

/* ==========================================
   MAIN PAGE
========================================== */

export default function Page() {
  // const [isMobile, setIsMobile] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  // const [tabletScale, setTabletScale] = useState(1);
  const [showScrollTop, setShowScrollTop] = useState(false);

  /* ==========================================
     RESPONSIVE TABLET SCALE
  ========================================== */

  const portfolioRef = useRef(null);

const [containerWidth, setContainerWidth] = useState(0);

useEffect(() => {
  const element = portfolioRef.current;

  if (!element) return;

  const resizeObserver = new ResizeObserver((entries) => {
    const width = entries[0].contentRect.width;
    setContainerWidth(width);
  });

  resizeObserver.observe(element);

  return () => {
    resizeObserver.disconnect();
  };
}, []);

// Responsive frame selection
const isMobile = containerWidth < 768;

// Automatically scale tablet frame
const tabletScale = Math.min(
  1,
  Math.max(0.1, (containerWidth - 32) / FRAME_WIDTH)
);

  // useEffect(() => {
  //   const update = () => {
  //     const width = window.innerWidth;

  //     setIsMobile(width < 768);
  //     setIsCompact(width < 1024);

  //     if (width >= 768) {
  //       const availableWidth = width - 48;
  //       const scale = Math.min(1, availableWidth / FRAME_WIDTH);

  //       setTabletScale(scale);
  //     }
  //   };

  //   update();

  //   window.addEventListener("resize", update);

  //   return () => {
  //     window.removeEventListener("resize", update);
  //   };
  // }, []);

  /* ==========================================
     SCROLL TO TOP
  ========================================== */

  const scrollToTop = () => {
    const lenis = window.lenisInstance;

    if (lenis?.scrollTo) {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ==========================================
     SCROLL PROGRESS
  ========================================== */

  const { scrollY, scrollYProgress } = useScroll();

  const ringOffset = useTransform(scrollYProgress, (progress) => {
    const value = Math.min(1, Math.max(0, progress || 0));

    return PROGRESS_RING * (1 - value);
  });

  useMotionValueEvent(scrollY, "change", (y) => {
    setShowScrollTop(y > 300);
  });

  useEffect(() => {
    setShowScrollTop(window.scrollY > 300);
  }, []);

  /* ==========================================
     RENDER
  ========================================== */

  const mobileScale = Math.min(
  1,
  Math.max(0.1, (containerWidth - 32) / 390)
);

  return (
    <>
      <SmoothScroll />

      <div>
        {/* ==========================================
            HOME
        ========================================== */}

        <ScrollExit distance={60}>
          <section id="mohamad-haashim/home">
            <Home />
          </section>
        </ScrollExit>

        {/* ==========================================
            ABOUT
        ========================================== */}

        
<ScrollExit>
  <motion.section
    ref={portfolioRef}
    id="mohamad-haashim/about"
    className="w-full flex justify-center mt-10"
    initial={{
      opacity: 0,
      scale: 0.9,
      y: -80,
    }}
    whileInView={{
      opacity: 1,
      scale: 1,
      y: 0,
    }}
    transition={{
      duration: 1,
      ease: "easeOut",
    }}
    viewport={{
      once: false,
      amount: 0.4,
    }}
  >
    {isMobile ? (
  /* Mobile Device Frame */
  <motion.div
    key="mobile-frame"
    className="relative w-full flex justify-center"
    style={{
      height: `${780 * mobileScale}px`,
    }}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.35 }}
  >
    <div
      style={{
        width: "390px",
        transformOrigin: "top center",
        transform: `scale(${mobileScale})`,
        position: "absolute",
        top: 0,
      }}
    >
      {/* Mobile Bezel */}
      <div className="relative bg-black rounded-[42px] p-3 shadow-2xl">

        {/* Mobile Status Bar */}
        <div className="flex justify-between items-center bg-black text-white px-5 py-3 text-xs rounded-t-[32px]">
          <span>9:41</span>

          <div className="flex items-center gap-2">
            <span>📶</span>
            <span>📡</span>
            <span>🔋78%</span>
          </div>
        </div>

        {/* Camera / Dynamic Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
          <div className="w-20 h-5 bg-black rounded-full" />
        </div>

        {/* Mobile Screen */}
        <div
          className="relative bg-white w-full h-[680px] rounded-[28px] overflow-y-auto overflow-x-hidden"
          data-lenis-prevent
        >
          {/* Background Image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${homeBg.src})`,
            }}
          />

          {/* Background Overlay */}
          <div
            aria-hidden="true"
            className="about-image-overlay absolute inset-0"
          />

          {/* About Content */}
          <div className="relative z-10 px-1 py-4">
            <About compact />
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <div className="flex justify-center items-center bg-black py-3 rounded-b-[32px]">
          <div className="w-24 h-1 bg-white rounded-full" />
        </div>

      </div>
    </div>
  </motion.div>
    ) : (
      /* Tablet Frame */
      <motion.div
        key="tablet-frame"
        className="relative w-full flex justify-center"
        style={{
          height: `${660 * tabletScale}px`,
        }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div
          style={{
            width: `${FRAME_WIDTH}px`,
            transformOrigin: "top center",
            transform: `scale(${tabletScale})`,
            position: "absolute",
            top: 0,
          }}
        >
          {/* Tablet Bezel */}
          <div className="bg-black rounded-3xl p-4 shadow-2xl relative">

            {/* Status Bar */}
            <div className="flex justify-between items-center bg-black bg-opacity-30 text-white text-xs px-4 py-1 rounded-t-3xl">

              <div className="flex items-center space-x-2 bg-gray-800 bg-opacity-70 px-3 py-1 rounded-full">
                <span className="whitespace-nowrap">
                  🔔 You have 3 new notifications
                </span>

                <span className="text-xs bg-red-500 px-2 py-0.5 rounded-full">
                  3
                </span>
              </div>

              <div className="flex items-end text-sm w-full justify-end space-x-3">
                <TabletClock />
              </div>

              <div className="flex items-center space-x-3">
                <span>📶</span>
                <span>🔋78%</span>
              </div>
            </div>

            {/* Camera Dot */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-800 rounded-full shadow-inner" />

            {/* Tablet Content */}
            <div
              className="relative bg-white rounded-b-2xl w-[860px] h-[540px] px-14 py-6 overflow-y-auto"
              data-lenis-prevent
            >
              {/* Background Image */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${homeBg.src})`,
                }}
              />

              {/* Image Overlay */}
              <div
                aria-hidden="true"
                className="about-image-overlay absolute inset-0"
              />

              {/* About Content */}
              <div className="relative z-10">
                <About compact />
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex justify-between items-center bg-black rounded-b-2xl p-2">

              <div className="relative">
                <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">
                  🏠︎
                </button>

                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  3
                </span>
              </div>

              <div className="relative">
                <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">
                  ↩
                </button>

                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  !
                </span>
              </div>

              <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">
                ↻
              </button>
            </div>

          </div>
        </div>
      </motion.div>
    )}
  </motion.section>
</ScrollExit>


        {/* ==========================================
            SKILLS
        ========================================== */}

        <motion.section
          id="mohamad-haashim/skills"
          initial={{
            opacity: 0,
            y: -40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          viewport={{
            once: false,
            amount: 0.05,
          }}
        >
          <Skills />
        </motion.section>

        {/* ==========================================
            PORTFOLIO
        ========================================== */}

        <motion.section
          id="mohamad-haashim/portfolio"
          initial={{
            opacity: 0,
            y: -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          viewport={{
            once: false,
            amount: 0.05,
          }}
        >
          <Portfolio />
        </motion.section>

        {/* ==========================================
            RESUME
        ========================================== */}

        <motion.section
          id="mohamad-haashim/resume"
          initial={{
            opacity: 0,
            y: -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          viewport={{
            once: false,
            amount: 0.05,
          }}
        >
          <Resume />
        </motion.section>

        {/* ==========================================
            CONTACT
        ========================================== */}

        <motion.section
          id="mohamad-haashim/contact"
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          viewport={{
            once: false,
            // On narrow/short screens the stacked Contact section is taller than
            // the viewport, so a 30% threshold could never be reached.
            amount: isCompact ? 0.05 : 0.3,
          }}
        >
          <Contact />
        </motion.section>

        {/* ==========================================
            FOOTER
        ========================================== */}

        <PageFooter />

        {/* ==========================================
            SCROLL TO TOP BUTTON
        ========================================== */}

        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="
              fixed
              bottom-4
              right-4
              sm:bottom-6
              sm:right-6
              w-14
              h-14
              flex
              items-center
              justify-center
              hover:scale-110
              transition-all
              duration-300
              z-50
            "
          >
            {/* Progress Ring */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 100 100"
            >
              {/* Background Circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="6"
              />

              {/* Progress Circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={PROGRESS_RING}
                style={{
                  strokeDashoffset: ringOffset,
                }}
              />

              <defs>
                <linearGradient id="gradient">
                  <stop offset="0%" stopColor="#fba85a" />
                  <stop offset="100%" stopColor="#f87295" />
                </linearGradient>
              </defs>
            </svg>

            {/* Button Background */}
            <div
              className="
                w-12
                h-12
                rounded-full
                bg-gradient-to-b
                from-[#fba85a]
                to-[#f87295]
                text-white
                shadow-lg
                flex
                items-center
                justify-center
              "
            >
              <ArrowUp size={22} />
            </div>
          </button>
        )}
      </div>
    </>
  );
}

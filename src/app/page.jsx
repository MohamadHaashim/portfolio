"use client";

import { motion } from "framer-motion";
import SmoothScroll from "../app/components/smoothscrolling";
import HomeSection from "../app/home/page";
import AboutSection from "../app/about/page";
import PortfolioSection from "../app/portfolio/page";
import SkillsSection from "../app/skills/page";
import ResumeSection from "../app/resume/page";
import ContactSection from "../app/contact/page";
import { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

export default function Page() {
  const [time, setTime] = useState("");
  // const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(false);
  const [tabletScale, setTabletScale] = useState(1);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const FRAME_WIDTH = 900; // fixed tablet frame width in px
  // const aboutWrapperRef = useRef<HTMLDivElement>(null);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      setTime(`${hours.toString().padStart(2, "0")}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Active section tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "portfolio", "skills", "resume", "contact"];
      let current = "home";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) current = id;
        }
      });
      // setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Responsive: detect mobile breakpoint + compute scale for tablet frame
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);

      if (w >= 768) {
        // Available width with some padding on each side
        const available = w - 48;
        const scale = Math.min(1, available / FRAME_WIDTH);
        setTabletScale(scale);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

//   useEffect(() => {
//   const handleScroll = () => {
//     setShowScrollTop(window.scrollY > 300);
//   };

//   window.addEventListener("scroll", handleScroll);

//   return () => window.removeEventListener("scroll", handleScroll);
// }, []);

useEffect(() => {
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / docHeight) * 100;

    setScrollProgress(progress);
    setShowScrollTop(scrollTop > 300);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <>
      <SmoothScroll />

      {/* <div className="space-y-32"> */}
      <div className="">
        {/* Home */}
        <section id="mohamad-haashim/home">
          <HomeSection />
        </section>

        {/* About */}
        <motion.section
          id="mohamad-haashim/about"
          // className="flex justify-center my-12"
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9, y: -80 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.4 }}
        >
          {isMobile ? (
            // ── Mobile layout: plain content, no frame ──
            <div className="w-full px-4">
              <AboutSection />
            </div>
          ) : (
            // ── Tablet/Desktop layout: scaled tablet frame ──
            // The outer div reserves the correct *rendered* height so the
            // page flow isn't broken when the frame is scaled down.
            <div
              // ref={aboutWrapperRef}
              className="relative w-full flex justify-center"
              style={{
                // Frame is 900px wide, ~620px tall (p4 bezel + statusbar + 500px content + bottombar)
                height: `${620 * tabletScale}px`,
              }}
            >
              {/* transform-origin top-center so scaling shrinks downward */}
              <div
                style={{
                  width: `${FRAME_WIDTH}px`,
                  transformOrigin: "top center",
                  transform: `scale(${tabletScale})`,
                  position: "absolute",
                  top: 0,
                }}
              >
                {/* Bezel */}
                <div className="bg-black rounded-3xl p-4 shadow-2xl relative">

                  {/* Status Bar */}
                  <div className="flex justify-between items-center bg-black bg-opacity-30 text-white text-xs px-4 py-1 rounded-t-3xl">
                    <div className="flex items-center space-x-2 bg-gray-800 bg-opacity-70 px-3 py-1 rounded-full">
                      <span className="whitespace-nowrap">🔔 You have 3 new notifications</span>
                      <span className="text-xs bg-red-500 px-2 py-0.5 rounded-full">3</span>
                    </div>
                    <div className="flex items-end text-sm w-full justify-end space-x-3">
                      <span>{time}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span>📶</span>
                      <span>🔋78% </span>
                    </div>
                  </div>

                  {/* Camera dot */}
                  <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-800 rounded-full shadow-inner" />

                  {/* Content */}
                  <div className="bg-white rounded-b-2xl w-[860px] h-[500px] p-16 overflow-y-auto">
                    <AboutSection />
                  </div>

                  {/* Bottom Nav */}
                  <div className="flex justify-between items-center bg-black rounded-b-2xl p-2">
                    <div className="relative">
                      <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">🏠︎</button>
                      <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">3</span>
                    </div>
                    <div className="relative">
                      <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">↩</button>
                      <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">!</span>
                    </div>
                    <button className="text-white px-4 py-1 hover:bg-gray-700 rounded">↻</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.section>

        {/* Skills */}
        <motion.section
          id="mohamad-haashim/skills"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <SkillsSection />
        </motion.section>

        {/* Portfolio */}
        <motion.section
          id="mohamad-haashim/portfolio"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <PortfolioSection />
        </motion.section>

        

        {/* Resume */}
        <motion.section
          id="mohamad-haashim/resume"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <ResumeSection />
        </motion.section>

        {/* Contact */}
        <motion.section
          id="mohamad-haashim/contact"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <ContactSection />
        </motion.section>

        {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="
            fixed
            bottom-6
            right-6
            w-14
            h-14
            flex
            items-center
            justify-center
            hover:scale-110
            transition-all
            duration-300
          "
        >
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
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={
                2 * Math.PI * 45 * (1 - scrollProgress / 100)
              }
            />

            <defs>
              <linearGradient id="gradient">
                <stop offset="0%" stopColor="#fba85a" />
                <stop offset="100%" stopColor="#f87295" />
              </linearGradient>
            </defs>
          </svg>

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
"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "../../app/components/SectionTitle";
import Temple from "../../../public/templeA.png";
import Car from "../../../public/carA.jpg";
import Bike from "../../../public/carA.png";
import Image from "next/image";
import { Astroid } from "lucide-react";
import klassridelogo from "../../../public/klassridelogo.png";
import edisonawardslogo from "../../../public/Edisonawaredslogo.webp";
import provetlogo from "../../../public/provetlogo.png";
import Adsautomationlogo from "../../../public/ADSAUTOMATION.png";

export default function Resume() {
  const studies = [
    {
      title: "Hermon Solution",
      location: "Chennai",
      year: "2024 - Present",
      desc1: "Developed and maintained scalable web and mobile applications.",
      desc2: "Led the development of major projects including Klass Ride, Provet Pharma, Edison Awards, and Green Dart.",
      desc3: "Participated in project planning, requirement analysis, testing, and deployment activities.",
      desc4: "Played a key role in team projects by developing core modules and integrating critical features.",
      desc5: "Led trainee developers and provided technical guidance.",
      video: "/hermon-solution-video.mp4",
      project: [Adsautomationlogo, klassridelogo, provetlogo, edisonawardslogo],
    },
    {
      title: "Bright UI Technologies",
      location: "Coimbatore",
      year: "2023 - 2024",
      desc1: "Worked on responsive web applications.",
      image: Temple,
    },
    {
      title: "Master's Degree",
      location: "Annai College",
      year: "2023",
      desc1: "Completed Master's Degree.",
      image: Car,
    },
    {
      title: "Bachelor's Degree",
      location: "Annai College",
      year: "2021",
      desc1: "Completed Bachelor's Degree.",
      image: Bike,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      { threshold: 0.4 }
    );
    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 overflow-hidden">
  <SectionTitle title="Resume" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 xl:px-8">

        {/* Route Line */}
        <div
          className={`absolute top-0 bottom-0 -translate-x-1/2 ${
            isMobile ? "left-4" : "left-1/2"
          }`}
        >
          <div className="w-2 h-full rounded-full bg-gradient-to-b from-[#fba85a] to-[#f87295]" />
        </div>

        {/* Moving Dot */}
        <div
          className={`absolute -translate-x-1/2 z-50 transition-all duration-700 ease-in-out ${
            isMobile ? "left-4" : "left-1/2"
          }`}
          style={{
            top: `${activeIndex * (isMobile ? 260 : 450) + 150}px`,
          }}
        >
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#fba85a] to-[#f87295] border-4 border-white shadow-[0_0_30px_rgba(248,114,149,0.7)]" />
        </div>

        {studies.map((study, index) => (
          <div
            key={index}
            data-index={index}
            ref={(el) => { sectionRefs.current[index] = el; }}
            className={`relative ${isMobile ? "py-10 pl-8" : "py-16"}`}
          >
            {isMobile ? (
              // ── Mobile: card only, no video ──
              <div
                className={`w-full rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-4 sm:p-6 transition-all duration-1000 ${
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
                    <p className="text-gray-700 text-xs break-words">{study.location}</p>
                    <p className="text-xs text-gray-500">{study.year}</p>
                  </div>
                </div>

                {/* Descriptions */}
                <ul className="mt-3 space-y-2">
                  {[study.desc1, study.desc2, study.desc3, study.desc4, study.desc5]
                    .filter(Boolean)
                    .map((desc, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 text-xs sm:text-sm leading-relaxed">
                        <Astroid size={12} className="mt-0.5 text-[#f87295] flex-shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                </ul>

                {/* Projects */}
                {study.project?.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-gray-700 mb-2">Projects</h4>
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

            ) : (
              // ── Desktop / Laptop / Tablet: two-column with video ──
              <div
                className={`flex items-center gap-30 lg:gap-40 xl:gap-50 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Details Card */}
                <div
                  className={`flex-1  min-w-0 rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-6 lg:p-8 transition-all duration-1000 ${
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
                      <p className="text-gray-700 text-sm lg:text-base break-words">{study.location}</p>
                      <p className="text-xs lg:text-sm text-gray-500">{study.year}</p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 lg:space-y-3">
                    {[study.desc1, study.desc2, study.desc3, study.desc4, study.desc5]
                      .filter(Boolean)
                      .map((desc, i) => (
                        <li key={i} className="flex items-start gap-2 lg:gap-3 text-gray-600 text-sm lg:text-base leading-relaxed">
                          <Astroid size={14} className="mt-1 text-[#f87295] flex-shrink-0" />
                          <span>{desc}</span>
                        </li>
                      ))}
                  </ul>

                  {study.project?.length > 0 && (
                    <div className="mt-5 lg:mt-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Projects</h4>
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

                {/* Center spacer — xl only */}
                <div className="hidden xl:block xl:w-[80px] flex-shrink-0" />

                {/* Video */}
                <div className="flex-1 min-w-0 flex justify-center">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={`rounded-3xl float-avatar transition-all duration-1000 w-full max-w-[450px] md:max-w-[390px] mb-5 lg:max-w-[420px] mb-6 xl:max-w-[500px] ${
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
                    <source src={study.video} type="video/mp4" />
                  </video>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
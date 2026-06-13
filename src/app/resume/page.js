"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "../../app/components/SectionTitle";
import Mosque from "../../../public/mosqueA.png"
import Temple from "../../../public/templeA.png"
import Car from "../../../public/carA.jpg"
import Bike from "../../../public/carA.png"
import Image from "next/image";
import { Astroid } from "lucide-react";
// import Video from "next/video";
// import Hermonsolutionvideo from "../../../public/hermon-solution-video.mp4"
// import { video } from "framer-motion/client";
import klassridelogo from "../../../public/klassridelogo.png";
import edisonawardslogo from "../../../public/Edisonawaredslogo.webp";
import provetlogo from "../../../public/provetlogo.png";
import Adsautomationlogo from "../../../public/ADSAUTOMATION.png";
import E_commerce from "../../../public/e-commercelogo.png"
import adminportallogo from "../../../public/ADMINPORTALlogo.png"

export default function Resume() {
  const studies = [
    {
      title: "Hermon Solution",
      location: "Chennai",
      year: "2024 - Present",
      desc1: "Developed and maintained scalable web and mobile applications.",
      desc2: "Led the development of major projects including Klass Ride, Provet Pharma, Edison Awards, and Green Dart.",
      desc3: "Participated in project planning, requirement analysis, testing, and deployment activities..",
      desc4: "Played a key role in team projects by developing core modules and integrating critical features.",
      desc5: "Led trainee developers and provided technical guidance.",
      // image: Hermonsolutionvideo,
      video: "/hermon-solution-video.mp4",
      project:[Adsautomationlogo,klassridelogo,provetlogo,edisonawardslogo],//  pening bizconvo,green dart,qmc
    
    },
    {
      title: "Bright UI Technologies",
      location: "Coimbatore",
      year: "2023 - 2024",
      desc: "Worked on responsive web applications.",
      image: Temple,
    },
    {
      title: "Master's Degree",
      location: "Annai College",
      year: "2023",
      desc: "Completed Master's Degree.",
      image: Car,
    },
    {
      title: "Bachelor's Degree",
      location: "Annai College",
      year: "2021",
      desc: "Completed Bachelor's Degree.",
      image: Bike,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);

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
        threshold: 0.5,
      }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 overflow-hidden">
      <SectionTitle title="Resume" />

      <div className="relative max-w-7xl mx-auto">
        {/* Route Line */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2">
          <div className="w-2 h-full rounded-full bg-gradient-to-b from-[#fba85a] to-[#f87295]" />
        </div>

        {/* Moving Dot */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-in-out"
          style={{
            top: `${activeIndex * 390 + 150}px`,
          }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#fba85a] to-[#f87295] border-4 border-white shadow-[0_0_30px_rgba(248,114,149,0.7)]" />
        </div>

        {studies.map((study, index) => (
          <div
            key={index}
            data-index={index}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className="relative py-24"
          >
            <div
              className={`flex items-center gap-16 ${
                index % 2 === 0
                  ? "flex-row"
                  : "flex-row-reverse"
              }`}
            >
              {/* Details Card */}
              <div
                className={`w-[42%] rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-8 transition-all duration-1000 ${
                  activeIndex === index
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-40 scale-90 translate-y-6"
                }`}
              >
               <div className="grid grid-cols-2 lg:grid-cols-2 items-start">
              <div className="px-1 text-start">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent">
                  {study.title}
                </h3>
              </div>

              <div className="px-2 text-end lg:text-end">
                <p className="text-gray-700">
                  {study.location}
                </p>

                <p className="text-sm text-gray-500">
                  {study.year}
                </p>
              </div>
            </div>

               <ul className="mt-4 space-y-3">
                {[study.desc1, study.desc2, study.desc3, study.desc4, study.desc5]
                  .filter(Boolean)
                  .map((desc, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-600 leading-relaxed"
                    >
                      <Astroid
                        size={16}
                        className="mt-1 text-[#f87295] flex-shrink-0"
                      />
                      <span>{desc}</span>
                    </li>
                  ))}
              </ul>
               
              </div>
                 
              

              <div className="w-[16%]" />

              <div className="w-[42%] flex justify-center">
              <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`rounded-3xl float-avatar transition-all duration-1000 ${
                    activeIndex === index
                      ? "opacity-100 scale-100"
                      : "opacity-20 scale-75"
                  }`}
                  style={{
                    width: "520px", 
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
             <div
                className={`w-[38%] mt-5 rounded-3xl bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 shadow-xl p-4 transition-all duration-1000 ${
                  activeIndex === index
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-40 scale-90 translate-y-6"
                }`}
              >
                 <div className="flex flex-wrap gap-4">
    {study.project?.map((logo, idx) => (
      <div
        key={idx}
        className="p-2 rounded-xl bg-white shadow-md hover:scale-150 transition-all duration-700 "
      >
        <Image
          src={logo}
          alt={`Project ${idx + 1}`}
          width={30}
          height={30}
          className="object-contain"
        />
      </div>
    ))}
  </div>
              </div>
          </div>
        ))}
      </div>
    </section>
  );
}
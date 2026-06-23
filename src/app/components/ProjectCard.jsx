"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState,useEffect } from "react";
import Image from "next/image";
import project from '../../../public/task.png'
import deficulties from '../../../public/difficulty.png'
import tech from '../../../public/service.png'
import Lenis from "lenis";
import {X,DoorOpen,NotebookText,ShieldAlert,Lightbulb,Zap,Crown  } from "lucide-react"
export default function ProjectCard({
  title,
  desc,
  link,
  index,
  isBlurred,
  onHoverStart,
  onHoverEnd,
  date,
  shortdes,
  Location,
  image,
  logo,
  technologies,
  difficuties,
  Solution,
  application,
  responsibilities,
}) {
  console.log(technologies?.[0],"project card tech");
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleOpenPopup = () => setIsOpen(true);
  const handleClosePopup = () => setIsOpen(false);
  // window.lenis = Lenis;
  const handleClick = () => {
    setStep((prev) => (prev < 2 ? prev + 1 : 0));
  };

  // const handleFlip = (e) => {
  //   e.stopPropagation();

  //   setImgIndex((prev) => (prev + 1) % image.length);
  // };
  
useEffect(() => {
  if (isOpen) {
    window.lenisInstance?.stop();

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  } else {
    window.lenisInstance?.start();

    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }

  return () => {
    window.lenisInstance?.start();

    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  };
}, [isOpen]);

useEffect(() => {
  const checkMobile = () => {
    setIsMobile(window.innerWidth < 640);
  };

  checkMobile();
  window.addEventListener("resize", checkMobile);

  return () => window.removeEventListener("resize", checkMobile);
}, []);

  return (
    <>
      {/* Card */}
      <motion.div
        className={`p-6 bg-white rounded-xl shadow-md transition duration-300 ${isBlurred ? "blur-sm opacity-60" : "opacity-100"
          }`}
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6, delay: index * 0.3 }}
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm text-gray-500">{application}</p>
          </div>

          <Image
            src={logo}
            alt={title}
            width={64}
            height={64}
            className="rounded object-cover"
          />
        </div>

        <p className="text-gray-600 mt-2">{shortdes}</p>

        <button
          onClick={handleOpenPopup}
          className="text-indigo-600 mt-3 inline-block font-medium hover:underline"
        >
          View Project →
        </button>
      </motion.div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        >
          
          <motion.div
           onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl
              w-[95vw] sm:w-[92vw] md:w-[90vw] lg:w-[88vw] xl:max-w-7xl
              h-[90vh] sm:h-[88vh] md:h-[85vh] lg:h-[80vh]
              p-4 sm:p-5 md:p-6 lg:p-8
              pointer-events-auto overflow-hidden"
          >
            {/* Header */}
            <div className="
            relative
            flex
            flex-col
            sm:flex-row
            gap-2
            mb-4
            pb-3">
  
  {/* Normal Border */}
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-200"></div>

          {/* Animated Border */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1,
              ease: "easeInOut"
            }}
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#fba85a] to-[#f87295]"
          />

          {/* Content */}
          <div className="flex justify-between">
          <h2 className="flex items-center gap-1 text-xl sm:text-2xl font-semibold">
   <Image
            src={logo}
            alt={title}
            width={64}
            height={64}
            className="rounded object-cover"
          />
  <span>{title}</span>
</h2>

          <div className="text-right">
            <p className="text-sm text-gray-600">{date}</p>
            <p className="text-sm text-gray-600">{Location}</p>
          </div>
          {isMobile &&
          <button onClick={handleClosePopup}>
          <span><X
      size={16}
      className="w-5 h-6"
      /></span>
      </button>
          }
        </div>
        </div>

        {isMobile && (
  <div
    className="
      w-full
      bg-white
      rounded-2xl
      mb-4
    "
  >
   
    <div
    className={`
    bg-white rounded-2xl flex-shrink-0
    ${isMobile
      ? "w-full pt-2 mb-4"
      : "w-[60px] sm:w-[70px] md:w-[80px] lg:w-[90px] xl:w-[120px] pt-10"
    }
  `}
  >
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
     animate={{
  width: isMobile ? "100%" : isHovered ? 160 : 70,
}}
      transition={{ duration: 0.3 }}
      className="overflow-hidden self-end"
    >
      <div
        className={`
    flex
    ${isMobile ? "flex-row justify-center gap-4" : "flex-col gap-10"}
  `}
  style={!isMobile ? { marginLeft: "21px" } : {}}
      >
        {/* Description */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(0);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 0
              ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={project}
            alt="Project"
            width={20}
            height={20}
          />
          {isHovered && <span>Description</span>}
        </button>

        {/* Difficulties */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(1);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 1
              ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={deficulties}
            alt="Difficulties"
            width={20}
            height={20}
          />
          {isHovered && <span>Difficulties</span>}
        </button>

        {/* Technologies */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(2);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 2
              ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={tech}
            alt="Technologies"
            width={20}
            height={20}
          />
          {isHovered && <span>Technologies</span>}
        </button>
      </div>
    </motion.div>
  </div>
  </div>
)}

    
            {/* Main Content */}
<div
  // onClick={handleClick}
   className={`
    ${isMobile ? "flex flex-col" : "flex"}
    gap-4 lg:gap-6
    h-[calc(100%-110px)]
    overflow-hidden
  `}
>
  {/* Left Images */}
  {!isMobile && (
  <div
    className="
    w-[140px]
      md:w-[140px]
      lg:w-[180px]
      h-full
      overflow-y-auto
       overflow-x-visible
      flex-shrink-0
      [scrollbar-width:none]
    "
    onWheel={(e) => e.stopPropagation()}
  >
    <AnimatePresence mode="wait">
      <motion.div className="cursor-pointer">
        {image.map((img, index) => (
          <Image
            key={index}
            src={img}
            alt={`${title}-${index}`}
            width={150}
            height={150}
            className="
              w-full
              h-auto
              rounded-xl
              object-contain
              mb-4
             hover:scale-125 transition-all duration-700 ease-in-out  hover:z-[999]
    relative
            "
          />
        ))}
      </motion.div>
    </AnimatePresence>
  </div>
  )}

  {/* Center Content */}
  <AnimatePresence mode="wait">
    <motion.div
      key={step}
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -80, opacity: 0 }}
      transition={{
        duration: 0.45,
        ease: "easeInOut",
      }}
      className="flex items-center w-[99%] overflow-hidden"
    >
      <div className="h-full pt-5 overflow-y-auto">
        {step === 0 && (
  <div>
    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-3">
       {/* <div className="bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] p-2 rounded-lg"> */}
    <NotebookText className="text-[#ff6b9d]" />
  {/* </div> */}
      <span>Project Overview</span>
    </h3>

    <p
      className="text-gray-700 leading-7"
      style={{ whiteSpace: "pre-line" }}
    >
      {desc}
    </p>
  </div>
)}

        {step === 1 && (
          <div>
          <h3 className="flex items-center gap-1 text-lg font-semibold text-gray-900 mb-3">
            <ShieldAlert className="text-[#ff6b9d]" />
            <span>Challenges Faced</span>
              </h3>
          <p className="text-gray-500 leading-7"
            style={{ whiteSpace: "pre-line" }}
          >
            {difficuties}
          </p>
         <h3 className="flex items-center gap-1 text-lg font-semibold text-gray-900 mt-10">
            <Crown   className="text-[#ff6b9d]" />
            <span>My Roles and Responsibilities</span>
          </h3>
          <p className="text-gray-500 leading-7"
          style={{ whiteSpace: "pre-line" }}
          >
        {responsibilities}
          </p>
          </div>
        )}

        {step === 2 && (
          <div className="">
          <h3 className="flex items-center gap-1 text-lg font-semibold text-gray-900 mb-3">
            <Lightbulb className="text-[#ff6b9d]" />
            <span>Solution</span>
          </h3>
          <p className="text-gray-500 leading-7"
          style={{ whiteSpace: "pre-line" }}
          >
        {Solution}
          </p>
          <div className="mt-10">
          <h3 className="flex items-center gap-1 text-lg font-semibold text-gray-900 mb-3">
            <Zap  className="text-[#ff6b9d]" />
            <span>Technologies</span>
          </h3>
          {/* <p className="text-gray-500 leading-7"
          style={{ whiteSpace: "pre-line" }}
          >
        {technologies}
          </p> */}

         <div className="flex gap-6">
  {technologies?.map((tech, index) => (
    <div key={index} className="relative group">
      <Image
        src={tech.icon}
        alt={tech.name}
        width={40}
        height={40}
        className="cursor-pointer transition-transform duration-300 group-hover:scale-110"
      />

      {/* Tooltip */}
      <div
        className={`
          absolute
          bottom-full
          mb-3
          whitespace-nowrap
          rounded-lg
          bg-white
          px-3
          py-1.5
          text-sm
          font-medium
          text-gray-700
          shadow-lg
          border
          border-gray-200
          opacity-0
          invisible
          translate-y-2
          transition-all
          duration-300
          ease-out
          group-hover:opacity-100
          group-hover:visible
          group-hover:translate-y-0
          z-[9999]

          ${index === 0
            ? "left-0 translate-x-0"
            : "left-1/2 -translate-x-1/2"
          }
        `}
      >
        {tech.name}

        {/* Arrow */}
        <div
          className={`
            absolute
            top-full
            w-3
            h-3
            bg-white
            border-r
            border-b
            border-gray-200
            rotate-45
            -mt-[6px]

            ${index === 0
              ? "left-4"
              : "left-1/2 -translate-x-1/2"
            }
          `}
        />
      </div>
    </div>
  ))}
</div>

           
</div>
          </div>
        )}
      </div>
    </motion.div>
  </AnimatePresence>

  {/* Right Menu */}
  {!isMobile && (
  <div
    className={"w-56 bg-white rounded-2xl pt-10 mt-15 flex flex-col justify-between"}
  >
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
     animate={{
  width: isMobile ? "100%" : isHovered ? 160 : 70,
}}
      transition={{ duration: 0.3 }}
      className="overflow-hidden self-end"
    >
      <div
        className={`
    flex
    ${isMobile ? "flex-row justify-center gap-4" : "flex-col gap-10"}
  `}
  style={!isMobile ? { marginLeft: "21px" } : {}}
      >
        {/* Description */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(0);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 0
              ? "text-gray-800  bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={project}
            alt="Project"
            width={22}
            height={22}
          />
          {isHovered && <span className="text-sm">Description</span>}
        </button>

        {/* Difficulties */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(1);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 1
              ? "text-gray-800  bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={deficulties}
            alt="Difficulties"
            width={22}
            height={22}
          />
          {isHovered && <span className="text-sm">Difficulties</span>}
        </button>

        {/* Technologies */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStep(2);
          }}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
            step === 2
              ? "text-gray-800 bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 border-l-4 border-[#de8ca9] font-semibold"
              : "text-gray-400 hover:bg-gray-50"
          }`}
        >
          <Image
            src={tech}
            alt="Technologies"
            width={22}
            height={22}
          />
          {isHovered && <span className="text-sm">Technologies</span>}
        </button>
      </div>
    </motion.div>
  </div>
  )}
</div>
 {!isMobile && (
<div className="md:mb-11 flex justify-end">
  <button
    onClick={handleClosePopup}
    className="
      group
      relative
      flex items-center justify-center
      bg-gradient-to-r from-[#fba85a] to-[#f87295]
      text-white
      px-6
      py-2.5
      rounded-lg
      hover:bg-gradient-to-r from-[#fba85a] to-[#f87295]
      transition-all duration-300
      overflow-hidden
    "
  >
    {/* Text */}
    <span className="transition-all duration-300 group-hover:opacity-0">
      Close
    </span>

    {/* Icon */}
    <DoorOpen 
      size={20}
      className="
        absolute
        opacity-0
        scale-50
        transition-all duration-300
        group-hover:opacity-100
        group-hover:scale-100
      "
    />
  </button>
</div>
 )}
          </motion.div>
        </div>
      )}

    </>
  );
}
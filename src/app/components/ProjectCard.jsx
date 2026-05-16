"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import project from '../../../public/task.png'
import deficulties from '../../../public/difficulty.png'
import tech from '../../../public/service.png'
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
  defuculties,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const handleOpenPopup = () => setIsOpen(true);
  const handleClosePopup = () => setIsOpen(false);
  const [imgIndex, setImgIndex] = useState(0);
  const handleClick = () => {
    setStep((prev) => (prev < 2 ? prev + 1 : 0));
  };

  const handleFlip = (e) => {
    e.stopPropagation();

    setImgIndex((prev) => (prev + 1) % image.length);
  };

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
            <p className="text-sm text-gray-500">{technologies}</p>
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
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 pointer-events-none">
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl shadow-2xl 
              w-[100%] sm:w-[90%] md:w-[85%] lg:w-[80%] xl:max-w-6xl 
              h-[70vh] sm:h-[85vh] md:h-[80vh] lg:h-[75vh] 
              pointer-events-auto overflow-hidden"
          >
            {/* Header */}
            <div className="relative flex justify-between items-start mb-4 pb-3">
  
  {/* Normal Border */}
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-200"></div>

          {/* Animated Border */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{
              duration: 0.8,
              ease: "easeInOut"
            }}
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#fba85a] to-[#f87295]"
          />

          {/* Content */}
          <h2 className="text-2xl font-semibold">{title}</h2>

          <div className="text-right">
            <p className="text-sm text-gray-600">{date}</p>
            <p className="text-sm text-gray-600">{Location}</p>
          </div>

        </div>

            {/* Main Content with Flip */}
            <div
              onClick={handleClick}
              className="flex gap-6 h-[350px] cursor-pointer perspective"
            >
              {/* <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  // className="flex  w-full"
                  style={{ transformStyle: "preserve-3d" }}
                >

                </motion.div>
                </AnimatePresence> */}
              <div className="w-24 flex-shrink-0 flex items-start mt-35">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imgIndex}
                    onClick={handleFlip}
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="cursor-pointer perspective"
                  >
                    <Image
                      src={image[imgIndex]}
                      alt={title}
                      width={200}
                      height={200}
                      // className="rounded-xl object-cover border shadow-md"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ x: 80, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -80, opacity: 0 }}
                  transition={{
                    duration: 0.45,
                    ease: "easeInOut"
                  }}
                  className="flex gap-6 w-full"
                >
                  {/* Content */}
                  <div className="flex-1 pt-5 overflow-y-auto">
                    {step === 0 && (
                      <p className="text-gray-700 leading-7">{desc}</p>
                    )}

                    {step === 1 && (
                      <p className="text-red-500 leading-7">
                        {defuculties}
                      </p>
                    )}

                    {step === 2 && (
                      <p className="text-blue-500 leading-7">
                        {technologies}
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="w-56 bg-white rounded-2xl pt-10  flex flex-col justify-between ">
                {/* Menu */}
                <motion.div
                  onHoverStart={() => setIsHovered(true)}
                  onHoverEnd={() => setIsHovered(false)}
                  animate={{ width: isHovered ? 160 : 70 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden self-end"
                >
                  <div className="flex flex-col gap-10" style={{ marginLeft: "21px" }}>


                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setStep(0);
                      }}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${step === 0
                          ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
                          : "text-gray-400 hover:bg-gray-50"
                        }`}
                    >
                      <Image src={project} alt="Project" width={20} height={20} />
                      {isHovered && <span>Description</span>}
                    </button>


                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setStep(1);
                      }}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${step === 1
                          ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
                          : "text-gray-400 hover:bg-gray-50"
                        }`}
                    >
                      <Image src={deficulties} alt="Difficulties" width={20} height={20} />
                      {isHovered && <span>Difficulties</span>}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setStep(2);
                      }}
                      className={`flex items-center gap-0 px-3 py-2 rounded-lg transition-all ${step === 2
                          ? "text-gray-800 bg-gradient-to-r from-[#fff3e8] to-[#ffeef5] border-l-4 border-[#de8ca9] font-semibold"
                          : "text-gray-400 hover:bg-gray-50"
                        }`}
                    >
                      <Image src={tech} alt="Technologies" width={20} height={20} style={{marginleft:"15px"}} />
                      {isHovered && <span>Technologies</span>}
                    </button>

                  </div>
                </motion.div>
              </div>

            </div>

            {/* Footer */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleClosePopup}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
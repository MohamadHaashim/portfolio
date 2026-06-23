"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import profilePic from "../../../public/softwarepic.png";

export default function HomeSection() {
  return (
    <motion.div
      className="min-h-screen flex flex-col justify-center items-center text-center bg-platinum-gradient px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full max-w-6xl mx-auto p-4">
        
        <div className="flex flex-col md:flex-row items-center justify-between">
          
          {/* Left Column - Text */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-start text-left md:pr-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
              Hi, I’m <span className="text-indigo-600">Haashim 👋</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-600">
              Frontend Developer | React | Tailwind | React Native
            </p>
          </div>

          {/* Right Column - Image (POSITION KEPT SAME) */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center mt-10 md:mt-0">
            <Image
              src={profilePic}
              alt="Haashim Profile"
              className="w-[220px] sm:w-[260px] md:w-[300px] lg:w-[350px] h-auto"
              priority
            />
          </div>

        </div>
      </div>
    </motion.div>
  );
}
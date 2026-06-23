"use client";

import { motion } from "framer-motion";
import SectionTitle from "../../app/components/SectionTitle";

export default function AboutSection() {
  return (
    <section className="w-full px-4 sm:px-6 md:px-10 lg:px-16 py-10 space-y-6 max-w-5xl mx-auto">

      <SectionTitle title="About Me" />

      <motion.p
        className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed text-justify"
        initial={{ opacity: 0, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      >
        I'm <b>Mohamad Haashim</b>, a passionate frontend developer with
        experience in <b>React.js, React Native, and Tailwind CSS</b>.
        I love building modern web and mobile applications with clean design
        and smooth user experience.
      </motion.p>

    </section>
  );
}
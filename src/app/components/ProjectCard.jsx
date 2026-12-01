"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  X,
  NotebookText,
  ShieldAlert,
  Lightbulb,
  Zap,
  ChessKing,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CalendarDays,
  MapPin,
} from "lucide-react";

const DETAIL_TABS = [
  { id: 0, label: "Overview", icon: NotebookText },
  { id: 1, label: "Challenges", icon: ShieldAlert },
  { id: 2, label: "Solution", icon: Lightbulb },
];

/* ───────────────────────── Project popup ───────────────────────── */
function ProjectModal({
  onClose,
  title,
  desc,
  date,
  Location,
  image = [],
  logo,
  technologies,
  difficuties,
  Solution,
  application,
  responsibilities,
}) {
  const [step, setStep] = useState(0);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const closeRef = useRef(null);
  const thumbRefs = useRef([]);
  const total = image.length;

  const go = useCallback(
    (dir) => setIndex((i) => (total ? (i + dir + total) % total : 0)),
    [total]
  );

  // keyboard: Esc closes (zoom first), arrows browse
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        zoom ? setZoom(false) : onClose();
      } else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, onClose, go]);

  // focus the close button on open, hand focus back to the trigger on close
  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  // keep the active thumbnail in view
  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [index]);

  const swipe = (_, info) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} project details`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      data-lenis-prevent
    >
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" />

      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative flex h-[94svh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:h-[90svh] lg:h-[84svh]"
      >
        {/* Header */}
        <header className="relative flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 sm:py-4">
          <Image
            src={logo}
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 shrink-0 rounded-lg object-cover sm:h-12 sm:w-12"
          />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-semibold text-gray-900 sm:text-xl">{title}</h2>
            <p className="truncate text-xs text-gray-500 sm:text-sm">{application}</p>
             
          </div>
          <div className="order-last flex basis-full flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500 sm:text-sm md:order-none md:basis-auto">
                {date && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={15} className="text-[#f87295]" />
                    {date}
                  </span>
                )}
                {Location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} className="text-[#f87295]" />
                    {Location}
                  </span>
                )}
              </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
          >
            <X size={20} />
          </button>

          <span className="absolute bottom-0 left-0 h-px w-full bg-gray-200" />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#fba85a] to-[#f87295]"
          />
        </header>

        {/* Body: on phones everything scrolls together, on desktop each column scrolls on its own */}
        <div
          className={`min-h-0 flex-1 overflow-y-auto lg:overflow-hidden ${
            total ? "lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]" : ""
          }`}
        >
          {/* Gallery */}
          {total > 0 && (
            <section className="flex flex-col gap-3 p-3 sm:p-5 lg:h-full lg:min-h-0" aria-label={`${title} screenshots`}>
              <div className="relative h-[40svh] min-h-[230px] overflow-hidden rounded-xl bg-gray-100 lg:h-auto lg:min-h-0 lg:flex-1">
                
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={index}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    drag={total > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={swipe}
                  >
                    <Image
                      src={image[index]}
                      alt={`${title} screenshot ${index + 1} of ${total}`}
                      fill
                      sizes="(min-width: 1024px) 56vw, 94vw"
                      draggable={false}
                      className="select-none object-contain p-1"
                    />
                  </motion.div>
                </AnimatePresence>

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous image"
                      className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next image"
                      className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}

                <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                  {index + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => setZoom(true)}
                  aria-label="View image full screen"
                  className="absolute bottom-2 right-2 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75"
                >
                  <Maximize2 size={16} />
                </button>
              </div>

              {/* Every image of the project as a thumbnail */}
              {total > 1 && (
                <div className="flex shrink-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
                  {image.map((img, i) => (
                    <button
                      key={i}
                      ref={(el) => {
                        thumbRefs.current[i] = el;
                      }}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show image ${i + 1}`}
                      aria-current={i === index}
                      className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-gray-100 ring-2 transition-all sm:h-16 sm:w-24 ${
                        i === index
                          ? "ring-[#f87295] opacity-100"
                          : "ring-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Details */}
          <section className="flex min-w-0 flex-col lg:h-full lg:min-h-0 lg:border-l lg:border-gray-200">
            <div className="shrink-0 px-4 pt-3 sm:px-6 sm:pt-5">
             

              <div role="tablist" aria-label="Project details" className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-gray-100 p-1">
                {DETAIL_TABS.map((t) => {
                  const Icon = t.icon;
                  const active = step === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStep(t.id)}
                      className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        active ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={`project-tab-${title}`}
                          className="absolute inset-0 rounded-lg bg-white shadow-sm"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <Icon size={15} className={active ? "text-[#ff6b9d]" : ""} />
                        {t.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-4 pb-6 pt-4 sm:px-6 lg:flex-1 lg:min-h-0 lg:overflow-y-auto" data-lenis-prevent>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  {step === 0 && (
                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <NotebookText className="text-[#ff6b9d]" />
                        <span>Project Overview</span>
                      </h3>
                      <p className="leading-7 text-gray-700" style={{ whiteSpace: "pre-line" }}>
                        {desc}
                      </p>
                    </div>
                  )}

                  {step === 1 && (
                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <ShieldAlert className="text-[#ff6b9d]" />
                        <span>Challenges Faced</span>
                      </h3>
                      <p className="leading-7 text-gray-600" style={{ whiteSpace: "pre-line" }}>
                        {difficuties}
                      </p>
                      <h3 className="mb-3 mt-8 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <ChessKing className="text-[#ff6b9d]" />
                        <span>My Roles and Responsibilities</span>
                      </h3>
                      <p className="leading-7 text-gray-600" style={{ whiteSpace: "pre-line" }}>
                        {responsibilities}
                      </p>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                        <Lightbulb className="text-[#ff6b9d]" />
                        <span>Solution</span>
                      </h3>
                      <p className="leading-7 text-gray-600" style={{ whiteSpace: "pre-line" }}>
                        {Solution}
                      </p>

                      {technologies?.length > 0 && (
                        <div className="mt-8">
                          <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <Zap className="text-[#ff6b9d]" />
                            <span>Technologies</span>
                          </h3>
                          <div className="flex flex-wrap gap-2.5">
                            {technologies.map((t, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-gray-700"
                              >
                                <Image src={t.icon} alt="" width={26} height={26} className="h-[26px] w-[26px] rounded-full object-cover" />
                                {t.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>
      </motion.div>

      {/* Full-screen image view */}
      <AnimatePresence>
        {zoom && total > 0 && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-3 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              e.stopPropagation();
              setZoom(false);
            }}
          >
            <div className="relative h-full w-full">
              <Image
                src={image[index]}
                alt={`${title} screenshot ${index + 1} of ${total}`}
                fill
                sizes="100vw"
                quality={90}
                className="object-contain"
              />
            </div>
            <button
              type="button"
              aria-label="Close full screen"
              className="absolute right-3 top-3 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X size={20} />
            </button>
            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ───────────────────────── Project card ───────────────────────── */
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
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleOpenPopup = () => setIsOpen(true);
  const handleClosePopup = useCallback(() => setIsOpen(false), []);

  useEffect(() => setMounted(true), []);

  // Pause page scrolling while the popup is open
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

  
  const getAssetPath = (path) => {
    if (!path) return "";

    // Handle imported Next.js image objects
    if (typeof path === "object" && path.src) {
      path = path.src;
    }

    // Handle non-string values safely
    if (typeof path !== "string") {
      console.error("Invalid image path:", path);
      return "";
    }

    // External image URLs
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }

    // Local development and GitHub Pages
    const basePath =
      process.env.NODE_ENV === "production" ? "/profolio" : "";

    return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
  };


  return (
    <>
      {/* Card */}
      <motion.div
        className={`group relative overflow-hidden p-5 sm:p-6 bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-[#f87295]/40 transition-all duration-300 ${isBlurred ? "md:blur-sm md:opacity-60" : "opacity-100"
          }`}
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
      >
        <span className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#fba85a] to-[#f87295] transition-all duration-500" />
        <div className="flex justify-between items-start gap-3">
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold break-words">{title}</h3>
            <p className="text-sm text-gray-500">{application}</p>
          </div>

          <Image
            src={getAssetPath(logo)}
            alt={title}
            width={64}
            height={64}
            className="rounded object-cover shrink-0 group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        <p className="text-gray-600 mt-2">{shortdes}</p>

        <button
          onClick={handleOpenPopup}
          className="text-indigo-600 mt-3 inline-block font-medium hover:underline cursor-pointer"
        >
          View Project →
        </button>
      </motion.div>

      {/* Popup (portaled to <body> so no parent transform can offset it) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <ProjectModal
                key="project-modal"
                onClose={handleClosePopup}
                title={title}
                desc={desc}
                date={date}
                Location={Location}
                image={image}
                logo={logo}
                technologies={technologies}
                difficuties={difficuties}
                Solution={Solution}
                application={application}
                responsibilities={responsibilities}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

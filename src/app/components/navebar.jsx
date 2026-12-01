"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SettingsButton, SettingsPanel } from "./SettingsMenu";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  const [showLogo, setShowLogo] = useState(false);
  const [expandNavbar, setExpandNavbar] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const[welcome,setWelcome] =useState(false)

  // mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);

  // settings panel (theme + font size)
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  // wrapper ref: lets the mobile menu close on outside tap / Escape
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const onPointerDown = (e) => {
      if (wrapperRef.current?.contains(e.target)) return;
      setMobileOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);


  useEffect(() => {
    setTimeout(() => setWelcome(true), 200);
    setTimeout(() => setWelcome(false), 2000);
    setTimeout(() => setShowLogo(true), 2300);
    setTimeout(() => setExpandNavbar(true), 1000);
    setTimeout(() => setShowMenu(true), 1800);
    
    setMounted(true);
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    handleResize(); // run once
    window.addEventListener("resize", handleResize);

    const handleScroll = () => {
      const sections = [
        "mohamad-haashim/home",
        "mohamad-haashim/about",
        "mohamad-haashim/skills",
        "mohamad-haashim/portfolio",
        "mohamad-haashim/resume",
        "mohamad-haashim/contact",
      ];

      let current = "home";

      sections.forEach((id) => {
        const element = document.getElementById(id);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    // Throttle to one measurement per frame (scroll can fire many times per frame)
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        handleScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);
   if (!mounted) return null;

  const navItems = [
    { id: "mohamad-haashim/home", label: "Home" },
    { id: "mohamad-haashim/about", label: "About" },
    { id: "mohamad-haashim/skills", label: "Skills" },
    { id: "mohamad-haashim/portfolio", label: "Portfolio" },
    { id: "mohamad-haashim/resume", label: "Resume" },
    { id: "mohamad-haashim/contact", label: "Contact" },
  ];

  return (
    <div ref={wrapperRef} className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50">
      {/* Navbar Container */}
      <div
        className={`
          app-nav
          flex items-center
          bg-white/80 backdrop-blur-xl
          shadow-xl border border-white/30
          overflow-hidden
          transition-all duration-1000 ease-in-out

          ${
            expandNavbar
              ? "w-[75vw] sm:w-[90vw] lg:w-[min(1150px,94vw)] px-4 sm:px-6 lg:px-8 py-3 lg:py-4 rounded-full"
              : "w-[140px] px-5 py-4 rounded-full"
          }
        `}
      >
        {/* Logo */}
<h1
  className={`
    whitespace-nowrap
    text-2xl font-bold
    bg-gradient-to-r from-[#fba85a] to-[#f87295]
    bg-clip-text text-transparent
    transition-all duration-1000 ease-out
    absolute
    ${
      welcome
        ? "translate-y-0 opacity-100"
        : "-translate-y-20 opacity-0"
    }
  `}
>
  Welcome
</h1>

<h1
  className={`
    whitespace-nowrap
    text-2xl font-bold
    bg-gradient-to-r from-[#fba85a] to-[#f87295]
    bg-clip-text text-transparent
    transition-all duration-1000 ease-out
    absolute
    ${
      showLogo
        ? "translate-y-0 opacity-100"
        : "translate-y-20 opacity-0"
    }
  `}
>
  Haashim
</h1>

 {/* <h1
          className={`
            whitespace-nowrap
            text-2xl font-bold
            bg-gradient-to-r from-[#fba85a] to-[#f87295]
            bg-clip-text text-transparent

            transition-all duration-1000 ease-out

            ${
              showLogo
                ? "translate-y-0 opacity-100"
                : "-translate-y-20 opacity-0"
            }
          `}
        >
          Haashim
        </h1> */}

        {/* ================= DESKTOP MENU (JS CONTROLLED) ================= */}
        {isDesktop && (
          <div
            className={`
              flex items-center gap-6 ml-auto
              transition-all duration-700

              ${
                showMenu
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-10"
              }
            `}
          >
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`
                  relative group
                  transition-all duration-700

                  ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-[#fba85a] to-[#f87295] bg-clip-text text-transparent"
                      : "text-gray-700"
                  }
                `}
              >
                {item.label}

                <span
                  className={`
                    absolute left-0 -bottom-1 h-[2px]
                    bg-gradient-to-r from-[#fba85a] to-[#f87295]
                    transition-all duration-300

                    ${
                      activeSection === item.id
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />
              </a>
            ))}

            <SettingsButton
              open={settingsOpen}
              onClick={() => {
                setSettingsOpen((v) => !v);
                setMobileOpen(false);
              }}
            />
          </div>
        )}

        {/* ================= MOBILE BUTTON ================= */}
        {!isDesktop && (
          <div className="ml-auto flex items-center gap-1">
            <SettingsButton
              open={settingsOpen}
              className={`transition-opacity duration-700 ${showMenu ? "opacity-100" : "pointer-events-none opacity-0"}`}
              onClick={() => {
                setSettingsOpen((v) => !v);
                setMobileOpen(false);
              }}
            />
            <button
              className="grid h-9 w-9 cursor-pointer place-items-center text-gray-800"
              aria-label="Toggle menu"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setSettingsOpen(false);
              }}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        )}
      </div>

      {/* ================= SETTINGS PANEL ================= */}
      <SettingsPanel open={settingsOpen} onClose={closeSettings} />

      {/* ================= MOBILE MENU ================= */}
      {!isDesktop && mobileOpen && (
        <div className="app-nav-menu mt-3 w-[75vw] sm:w-[90vw] max-w-[520px] mx-auto bg-white/90 backdrop-blur-xl shadow-xl rounded-2xl p-4 max-h-[calc(100svh-6rem)] overflow-y-auto">
          <div className="flex flex-col gap-1">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`
                  block py-2.5 text-sm font-medium
                  ${
                    activeSection === item.id
                      ? "text-pink-500"
                      : "text-gray-700"
                  }
                `}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
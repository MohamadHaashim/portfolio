"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  const [showLogo, setShowLogo] = useState(false);
  const [expandNavbar, setExpandNavbar] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    // Step 1 - Logo drops
    setTimeout(() => {
      setShowLogo(true);
    }, 200);

    // Step 2 - Navbar expands
    setTimeout(() => {
      setExpandNavbar(true);
    }, 1200);

    // Step 3 - Menu appears
    setTimeout(() => {
      setShowMenu(true);
    }, 1800);

    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "portfolio",
        "skills",
        "resume",
        "contact",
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

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Portfolio" },
    { id: "skills", label: "Skills" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50">
      {/* Navbar Container */}
      <div
        className={`
          flex items-center
          bg-white/80 backdrop-blur-xl
          shadow-xl border border-white/30
          overflow-hidden

          transition-all duration-1000 ease-in-out

          ${
            expandNavbar
              ? "w-[1150px] px-8 py-4 rounded-full"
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

            ${
              showLogo
                ? "translate-y-0 opacity-100"
                : "-translate-y-20 opacity-0"
            }
          `}
        >
          Haashim
        </h1>

        {/* Menu */}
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
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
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
        </div>
      </div>
    </div>
  );
}
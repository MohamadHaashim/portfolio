
import "./globals.css";
import Navbar from "../app/components/navebar";
import "../app/styles/globals.css";
import { ThemeProvider } from "../app/components/ThemeProvider";
import AvatarCompanion from "../../src/avatar/AvatarCompanion";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Haashim Portfolio",
  description: "Personal portfolio of Mohamad Haashim",
};

/* Runs before first paint */

/* Runs before first paint */
const APPEARANCE_INIT = `(function(){
  try {
    var s = JSON.parse(
      localStorage.getItem("portfolio-appearance") || "{}"
    );

    var d = document.documentElement;

    var themes = ["light", "golden-black"];
    var fonts = {
      sm: 0.9,
      md: 1,
      lg: 1.125,
      xl: 1.25
    };

    var scrollbars = {
      default: "#999999",
      orange: "#fba85a",
      pink: "#f87295",
      gold: "#d4a017"
    };

    var cursors = ["default", "accent", "precision"];

    var theme = themes.includes(s.theme)
      ? s.theme
      : "light";

    var font = fonts[s.font] || 1;

    var scrollbar = Object.prototype.hasOwnProperty.call(
      scrollbars,
      s.scrollbar
    ) ? s.scrollbar : "orange";

    var cursor = cursors.includes(s.cursor)
      ? s.cursor
      : "default";

    d.setAttribute("data-theme", theme);

    d.setAttribute(
      "data-mode",
      theme === "light" ? "light" : "dark"
    );

    d.setAttribute("data-scrollbar", scrollbar);
    d.setAttribute("data-cursor", cursor);

    d.style.setProperty("--font-scale", String(font));

    d.style.setProperty(
      "--scrollbar-thumb",
      scrollbars[scrollbar]
    );

  } catch(e) {}
})();`;


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="dark"
      data-theme="light"
      data-mode="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_INIT }} />
      </head>

      <body className="text-gray-900 antialiased">

        <ThemeProvider>

          {/* Global Fixed Background */}
          <div
            className="portfolio-bg fixed inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
            style={{ margin: 0, zIndex: 0 }}
          >
            <span
              className="pf-glyph text-4xl md:text-5xl"
              style={{ top: "9%", left: "6%" }}
            >
              {"</>"}
            </span>

            <span
              className="pf-glyph pf-hide-sm text-3xl md:text-4xl"
              style={{ top: "18%", right: "8%", animationDelay: "-3s" }}
            >
              {"{ }"}
            </span>

            <span
              className="pf-glyph text-2xl md:text-3xl"
              style={{ top: "46%", left: "3%", animationDelay: "-5s" }}
            >
              01
            </span>

            <span
              className="pf-glyph pf-hide-sm text-3xl md:text-4xl"
              style={{ top: "58%", right: "5%", animationDelay: "-2s" }}
            >
              {"=>"}
            </span>

            <span
              className="pf-glyph text-2xl md:text-3xl"
              style={{ bottom: "12%", left: "10%", animationDelay: "-7s" }}
            >
              API
            </span>

            <span
              className="pf-glyph pf-hide-sm text-3xl md:text-4xl"
              style={{ bottom: "9%", right: "12%", animationDelay: "-4s" }}
            >
              {"</ >"}
            </span>
          </div>

          {/* Main Website Content */}
          <div className="relative z-10">
            <Navbar />

            <main className="pt-20 max-w-[94%] md:max-w-[90%] h-full mx-auto px-2">
              {children}
            </main>
          </div>

          {/* Interactive avatar (fixed, bottom-left) */}
          <AvatarCompanion />

        </ThemeProvider>

      </body>
    </html>
  );
}

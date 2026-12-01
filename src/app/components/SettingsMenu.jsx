
"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Check,
  RotateCcw,
  Settings,
  X,
  MousePointer2,
  Palette,
  Scroll,
  Type,
} from "lucide-react";

import {
  FONT_SIZES,
  THEMES,
  SCROLLBAR_STYLES,
  CURSOR_STYLES,
  useAppearance,
} from "./ThemeProvider";

/* ==========================================
   SETTINGS BUTTON
========================================== */

export function SettingsButton({ open, onClick, className = "" }) {
  return (
    <button
      type="button"
      data-settings-toggle
      onClick={onClick}
      aria-label="Open settings"
      aria-expanded={open}
      aria-haspopup="dialog"
      className={`grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-gray-700 transition-colors hover:bg-black/5 ${className}`}
    >
      <motion.span
        animate={{ rotate: open ? 90 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="grid place-items-center"
      >
        <Settings size={20} />
      </motion.span>
    </button>
  );
}

/* ==========================================
   SETTINGS PANEL
========================================== */

export function SettingsPanel({ open, onClose }) {
  const {
    theme,
    font,
    scrollbar,
    cursor,
    setTheme,
    setFont,
    setScrollbar,
    setCursor,
    reset,
  } = useAppearance();

  const ref = useRef(null);

  /* Close outside click and Escape */
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e) => {
      if (ref.current?.contains(e.target)) return;
      if (e.target.closest?.("[data-settings-toggle]")) return;

      onClose();
    };

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className="absolute left-1/2 top-full z-50 mt-3 w-[min(92vw,360px)] -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={ref}
            role="dialog"
            aria-label="Appearance settings"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="settings-panel max-h-[calc(100svh-6.5rem)] w-full origin-top overflow-y-auto rounded-2xl p-4 shadow-2xl sm:p-5"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Settings</h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full opacity-70 transition-opacity hover:opacity-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* THEME */}
            <div className="mt-4">
              <p className="flex items-center gap-2 text-sm font-medium opacity-80">
                <Palette size={15} />
                Theme
              </p>

              <div
                className="mt-2 grid grid-cols-2 gap-2.5"
                role="radiogroup"
                aria-label="Theme"
              >
                {THEMES.map((t) => {
                  const active = theme === t.id;

                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTheme(t.id)}
                      className={`relative cursor-pointer rounded-xl border p-2.5 text-left transition-all ${
                        active
                          ? "border-[var(--accent-2)] ring-2 ring-[var(--accent-2)]/40"
                          : "border-current/15 hover:border-current/40"
                      }`}
                    >
                      <span
                        className="block h-12 w-full overflow-hidden rounded-lg border border-black/10"
                        style={{ background: t.swatch[0] }}
                      >
                        <span className="flex h-full items-end gap-1.5 p-1.5">
                          <span
                            className="h-5 w-5 rounded-full"
                            style={{
                              background: `linear-gradient(135deg, ${t.swatch[1]}, ${t.swatch[2]})`,
                            }}
                          />

                          <span
                            className="mb-1 h-1.5 flex-1 rounded-full"
                            style={{
                              background: t.swatch[1],
                              opacity: 0.55,
                            }}
                          />
                        </span>
                      </span>

                      <span className="mt-2 block text-[13px] font-semibold leading-tight">
                        {t.label}
                      </span>

                      <span className="block text-[11px] leading-tight opacity-60">
                        {t.hint}
                      </span>

                      {active && (
                        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-gradient-to-r from-[#fba85a] to-[#f87295] text-white">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FONT SIZE */}
            <div className="mt-5">
              <p className="flex items-center gap-2 text-sm font-medium opacity-80">
                <Type size={15} />
                Font size
              </p>

              <div
                className="mt-2 grid grid-cols-4 gap-1.5 rounded-xl border border-current/15 p-1"
                role="radiogroup"
                aria-label="Font size"
              >
                {FONT_SIZES.map((f, i) => {
                  const active = font === f.id;

                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={f.label}
                      title={f.label}
                      onClick={() => setFont(f.id)}
                      className={`grid cursor-pointer place-items-center rounded-lg py-2 font-semibold transition-colors ${
                        active
                          ? "bg-gradient-to-r from-[#fba85a] to-[#f87295] text-white"
                          : "hover:bg-current/10"
                      }`}
                      style={{ fontSize: `${13 + i * 3}px` }}
                    >
                      Aa
                    </button>
                  );
                })}
              </div>

              <p className="mt-1.5 text-xs opacity-60">
                {FONT_SIZES.find((f) => f.id === font)?.label}
              </p>
            </div>

            {/* SCROLLBAR */}
            <div className="mt-5">
              <p className="flex items-center gap-2 text-sm font-medium opacity-80">
                <Scroll size={15} />
                Scrollbar color
              </p>

              <div className="mt-2 grid grid-cols-4 gap-2">
                {SCROLLBAR_STYLES.map((item) => {
                  const active = scrollbar === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScrollbar(item.id)}
                      aria-label={`${item.label} scrollbar`}
                      aria-pressed={active}
                      title={item.label}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 transition-all ${
                        active
                          ? "border-[var(--accent-2)] bg-current/5 ring-2 ring-[var(--accent-2)]/30"
                          : "border-current/15 hover:border-current/40"
                      }`}
                    >
                      <span
                        className="h-6 w-6 rounded-full border border-black/10"
                        style={{ background: item.color }}
                      />

                      <span className="text-[10px] font-medium">
                        {item.label}
                      </span>

                      {active && (
                        <Check
                          size={12}
                          className="text-[var(--accent-2)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MOUSE CURSOR */}
            <div className="mt-5">
              <p className="flex items-center gap-2 text-sm font-medium opacity-80">
                <MousePointer2 size={15} />
                Mouse cursor
              </p>

              <div className="mt-2 grid grid-cols-3 gap-2">
                {CURSOR_STYLES.map((item) => {
                  const active = cursor === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCursor(item.id)}
                      aria-pressed={active}
                      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-3 transition-all ${
                        active
                          ? "border-[var(--accent-2)] bg-current/5 ring-2 ring-[var(--accent-2)]/30"
                          : "border-current/15 hover:border-current/40"
                      }`}
                    >
                      <MousePointer2
                        size={22}
                        className={
                          active
                            ? "text-[var(--accent-2)]"
                            : "opacity-60"
                        }
                      />

                      <span className="text-xs font-semibold">
                        {item.label}
                      </span>

                      <span className="text-center text-[9px] opacity-50">
                        {item.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RESET */}
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
            >
              <RotateCcw size={14} />
              Reset to default
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

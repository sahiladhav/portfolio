"use client";

import { useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "light" | "dark";

// The `data-theme` attribute on <html> is the source of truth: the no-flash
// script in layout.tsx sets it before first paint. Subscribe to it instead of
// mirroring it into component state, so the two can never drift.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
}

function getSnapshot(): Theme {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// No DOM on the server, and the real value isn't known until the pre-paint
// script runs. Returning null keeps the hydrated markup matching the server's
// and defers the icon by one render — which is what avoids an icon flash.
function getServerSnapshot(): Theme | null {
    return null;
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const isDark = theme === "dark";

    const toggle = () => {
        const next: Theme = isDark ? "light" : "dark";
        // Drives the MutationObserver above, which re-renders this button.
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch {
            /* ignore storage failures (private mode, etc.) */
        }
    };

    return (
        <button
            onClick={toggle}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="relative w-9 h-9 flex items-center justify-center rounded-full text-text/70 hover:text-text hover:bg-text/5 transition-colors"
        >
            {/* Hold the icon back until the real theme is known, to avoid a flash */}
            <AnimatePresence mode="wait" initial={false}>
                {theme !== null && (
                    <motion.span
                        key={theme}
                        initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {isDark ? (
                            /* Sun */
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="4" />
                                <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                            </svg>
                        ) : (
                            /* Moon */
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                            </svg>
                        )}
                    </motion.span>
                )}
            </AnimatePresence>
        </button>
    );
}

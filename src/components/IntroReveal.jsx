import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * High-craft obsidian + ember intro reveal with the NINE ROAD logo.
 * Uses GPU-composited transforms, opacity, and clip-path for zero-jitter 60fps playback.
 */
export default function IntroReveal({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Lock scroll briefly during the 1.85s intro sequence
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleExitComplete = () => {
    document.body.style.overflow = "";
    onComplete?.();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="nine-road-intro"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090a0c] select-none cursor-pointer overflow-hidden"
          style={{ willChange: "transform" }}
          aria-label="NINE ROAD Studio Intro"
        >
          {/* Ambient ember radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: [0, 0.85, 0.55], scale: [0.65, 1.15, 1] }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,90,31,0.28) 0%, rgba(234,74,18,0.08) 45%, rgba(9,10,12,0) 72%)",
              willChange: "transform, opacity",
            }}
          />

          {/* Subtle precision horizon line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 0.9, 0.25] }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute w-[72vw] max-w-xl h-[1px] bg-gradient-to-r from-transparent via-ember to-transparent"
            style={{ willChange: "transform, opacity" }}
          />

          {/* Centerpiece Logo Reveal */}
          <div className="relative flex flex-col items-center gap-5 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.78, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative"
              style={{ willChange: "transform, opacity" }}
            >
              {/* Glossy light sweep across the logo */}
              <div className="relative overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/nine-road-logo.png"
                  alt="NINE ROAD"
                  className="h-16 sm:h-20 w-auto object-contain drop-shadow-[0_10px_28px_rgba(255,90,31,0.35)]"
                  decoding="sync"
                  loading="eager"
                />
                <motion.div
                  initial={{ x: "-130%" }}
                  animate={{ x: "160%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  style={{ willChange: "transform" }}
                />
              </div>
            </motion.div>

            {/* Tagline reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center gap-3"
              style={{ willChange: "transform, opacity" }}
            >
              <span className="h-[1px] w-6 bg-ember/70" />
              <span className="font-label text-[11px] sm:text-xs uppercase tracking-[0.28em] text-on-obsidian/80">
                Precision Detailing &amp; PPF
              </span>
              <span className="h-[1px] w-6 bg-ember/70" />
            </motion.div>
          </div>

          {/* Bottom ember progress bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-ember via-gold to-ember"
            style={{ willChange: "transform" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

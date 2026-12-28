import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Star } from "lucide-react";
import { useStudio } from "../context/StudioContext";
import { REVIEWS, STUDIO_BUSINESS } from "../data/studioData";

const HEADLINES_EN = [
  "Above and beyond service",
  "Cold dent repair without repainting",
  "Clean work & fair pricing",
  "Factory finish restored",
  "Honest team & precision PDR",
];

const HEADLINES_AR = [
  "خدمة وشغل فوق الممتاز",
  "تعديل بارد بدون سمكرة أو رش",
  "شغل نظيف وأسعار ممتازة",
  "السيارة رجعت كأنها جديدة",
  "أمانة ودقة في التعديل البارد",
];

export default function ReviewDeckSection() {
  const { isAr } = useStudio();
  const [[index, direction], setPage] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const paginate = (newDir) => {
    setPage(([prevIdx]) => [
      (prevIdx + newDir + REVIEWS.length) % REVIEWS.length,
      newDir,
    ]);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setPage(([prevIdx]) => [(prevIdx + 1) % REVIEWS.length, 1]);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const frontReview = REVIEWS[index];
  const backOne = REVIEWS[(index + 1) % REVIEWS.length];
  const backTwo = REVIEWS[(index + 2) % REVIEWS.length];

  const cardVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      y: 10,
      rotate: dir > 0 ? 4 : -4,
      scale: 0.94,
      opacity: 0,
    }),
    center: {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 320,
        damping: 26,
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -240 : 240,
      y: 16,
      rotate: dir > 0 ? -8 : 8,
      scale: 0.92,
      opacity: 0,
      transition: { duration: 0.24, ease: "easeIn" },
    }),
  };

  return (
    <section
      className="bg-surface-container py-14 md:py-24 lg:py-32 cv-auto overflow-x-clip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.03em] leading-[1.08] text-balance">
            {isAr ? (
              <>
                <span>آراء ملاك السيارات </span>
                <span className="text-primary">في الأحساء</span>
              </>
            ) : (
              <>
                <span>Trusted by drivers </span>
                <span className="text-primary">across Al-Ahsa</span>
              </>
            )}
          </h2>

          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            {isAr
              ? "مراجعات حقيقية نشرها عملاؤنا مباشرة على خرائط جوجل بعد استلام سياراتهم من مركزنا في الكلابية."
              : "Every review here was posted directly by local owners on Google Maps after picking up their car from our Al-Kilabiyah bay."}
          </p>

          <a
            href={STUDIO_BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-full bg-surface border border-outline-variant hover:border-primary transition-colors text-body-sm font-medium text-on-surface"
          >
            <span className="flex items-center gap-0.5 text-primary">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} size={13} fill="currentColor" strokeWidth={1.5} />
              ))}
            </span>
            <span>
              {isAr ? "4.8★ من 30 مراجعة على جوجل" : "4.8★ across 30 Google Maps reviews"}
            </span>
            <ExternalLink size={14} className="text-on-surface-variant group-hover:text-primary transition-colors" />
          </a>
        </div>

        {/* Right Interactive Physics-Animated Stacked Deck */}
        <div className="lg:col-span-7 flex flex-col items-center gap-6 md:gap-8">
          <div className="relative w-full max-w-xl h-[265px] sm:h-[295px]">
            {/* Back Card 2 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-surface border border-outline-variant p-6 sm:p-8 translate-y-7 translate-x-3 rotate-[3.2deg] scale-[0.94] opacity-60 shadow-sm pointer-events-none"
            >
              <div className="font-headline font-bold text-headline-md text-on-surface/40">
                {isAr
                  ? HEADLINES_AR[(index + 2) % HEADLINES_AR.length]
                  : HEADLINES_EN[(index + 2) % HEADLINES_EN.length]}
              </div>
              <p className="mt-3 font-body text-body-sm text-on-surface-variant/40 line-clamp-2">
                {isAr ? backTwo.quoteAr : backTwo.quoteEn}
              </p>
            </div>

            {/* Back Card 1 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-surface border border-outline-variant p-6 sm:p-8 translate-y-3.5 translate-x-1.5 rotate-[1.6deg] scale-[0.97] opacity-85 shadow-md pointer-events-none"
            >
              <div className="font-headline font-bold text-headline-md text-on-surface/55">
                {isAr
                  ? HEADLINES_AR[(index + 1) % HEADLINES_AR.length]
                  : HEADLINES_EN[(index + 1) % HEADLINES_EN.length]}
              </div>
              <p className="mt-3 font-body text-body-sm text-on-surface-variant/55 line-clamp-2">
                {isAr ? backOne.quoteAr : backOne.quoteEn}
              </p>
            </div>

            {/* Active Animated Front Card (Drag or Click Arrows) */}
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.article
                key={index}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) paginate(1);
                  else if (info.offset.x > 70) paginate(-1);
                }}
                className="absolute inset-0 z-30 cursor-grab active:cursor-grabbing rounded-2xl bg-surface border border-outline-variant p-6 sm:p-8 flex flex-col justify-between shadow-xl select-none"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-headline font-bold text-headline-md text-on-surface">
                      {isAr
                        ? HEADLINES_AR[index % HEADLINES_AR.length]
                        : HEADLINES_EN[index % HEADLINES_EN.length]}
                    </h3>
                    <div className="flex items-center gap-0.5 text-ember shrink-0 pt-1">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={15} fill="currentColor" strokeWidth={1.5} />
                      ))}
                    </div>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    “{isAr ? frontReview.quoteAr : frontReview.quoteEn}”
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-outline-variant/60">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-primary/15 text-primary font-headline font-bold text-title-md inline-flex items-center justify-center shrink-0">
                      {frontReview.author.slice(0, 1).toUpperCase()}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title font-bold text-title-md text-on-surface">
                        {frontReview.author}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {isAr ? frontReview.badgeAr : frontReview.badgeEn}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-surface-container font-label text-[11px] text-on-surface-variant">
                    {isAr ? frontReview.serviceTagAr : frontReview.serviceTagEn}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Deck Prev / Next Controls */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label={isAr ? "المراجعة السابقة" : "Previous review"}
              className="w-11 h-11 rounded-full bg-primary/15 text-primary hover:bg-primary hover:text-white active:scale-95 inline-flex items-center justify-center transition-all duration-200"
            >
              <ArrowLeft size={18} strokeWidth={2} className={isAr ? "rotate-180" : ""} />
            </button>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {index + 1} / {REVIEWS.length}
            </span>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label={isAr ? "المراجعة التالية" : "Next review"}
              className="w-11 h-11 rounded-full bg-primary/15 text-primary hover:bg-primary hover:text-white active:scale-95 inline-flex items-center justify-center transition-all duration-200"
            >
              <ArrowRight size={18} strokeWidth={2} className={isAr ? "rotate-180" : ""} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

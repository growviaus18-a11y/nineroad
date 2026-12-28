import React from "react";
import Header from "./Header";
import { useStudio } from "../context/StudioContext";

export default function SubpageHero({
  breadcrumbEn,
  breadcrumbAr,
  titleEn,
  titleAr,
  accentEn,
  accentAr,
  subtitleEn,
  subtitleAr,
  bgImage,
  stats = [],
}) {
  const { isAr, studioStatus } = useStudio();

  return (
    <section className="hero-ember-stage text-on-obsidian relative overflow-x-clip min-h-[56svh] md:min-h-0 flex flex-col justify-between">
      {bgImage && (
        <>
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="hidden sm:block absolute inset-0 w-full h-full object-cover object-center opacity-25 mix-blend-luminosity pointer-events-none select-none"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/70 to-transparent pointer-events-none" />
        </>
      )}

      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-6 pb-10 md:pt-12 md:pb-14 flex flex-col gap-4 md:gap-5">
        <span className="font-label text-[11px] uppercase tracking-wider text-on-obsidian/70">
          {isAr ? breadcrumbAr : breadcrumbEn}
        </span>

        <h1 className="font-display font-extrabold text-[40px] sm:text-[56px] lg:text-[68px] leading-[0.98] tracking-[-0.035em] text-on-obsidian max-w-3xl text-balance">
          <span className="text-ember">{isAr ? titleAr : titleEn}</span>
          {(accentEn || accentAr) && (
            <>
              <br />
              <span>{isAr ? accentAr : accentEn}</span>
            </>
          )}
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-obsidian/85 max-w-xl text-pretty leading-relaxed">
          {isAr ? subtitleAr : subtitleEn}
        </p>

        {stats.length > 0 && (
          <div className="mt-4 pt-5 border-t border-on-obsidian/15 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((st, idx) => (
              <div key={idx} className="flex flex-col gap-0.5">
                <span className="font-label text-[10px] uppercase tracking-wider text-on-obsidian/60">
                  {isAr ? st.labelAr : st.labelEn}
                </span>
                <span className="font-body font-semibold text-body-md md:text-title-md text-on-obsidian tabular-nums">
                  {isAr ? st.valueAr : st.valueEn}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

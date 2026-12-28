import React, { useState } from "react";
import { useStudio } from "../context/StudioContext";
import Icon from "./Icon";

export default function BeforeAfterSlider({
  image = "/images/before-after-911.webp",
  beforeImage,
  afterImage,
  alt = "Corrected and ceramic coated Porsche 911 hood reflection",
  heightClass = "h-80 md:h-[420px]",
  showLabels = false,
  beforeLabelEn = "BEFORE",
  beforeLabelAr = "قبل",
  afterLabelEn = "AFTER",
  afterLabelAr = "بعد",
  beforeClassName = "",
}) {
  const { isAr } = useStudio();
  const [percent, setPercent] = useState(50);

  const afterSrc = afterImage || image;
  const beforeSrc = beforeImage || image;

  return (
    <div className={`ba-compare rounded-xl overflow-hidden border border-outline-variant bg-obsidian relative ${heightClass}`}>
      {/* Right / After */}
      <img
        src={afterSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />

      {/* Left / Before */}
      <div
        className="ba-overlay"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={isAr ? "قبل العمل" : "Before detailing"}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${beforeClassName}`}
        />
      </div>

      {/* Center vertical handle */}
      <div
        className="absolute inset-y-0 w-0.5 bg-surface pointer-events-none flex items-center justify-center"
        style={{ left: `${percent}%` }}
      >
        <span className="w-8 h-8 rounded-full bg-surface text-on-surface border border-outline shadow-lg inline-flex items-center justify-center">
          <Icon name="compare_arrows" size={16} />
        </span>
      </div>

      {showLabels && (
        <>
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/80 backdrop-blur-sm border border-on-obsidian/15 font-label text-[10px] uppercase tracking-wider text-on-obsidian pointer-events-none">
            {isAr ? beforeLabelAr : beforeLabelEn}
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-obsidian/80 backdrop-blur-sm border border-ember/50 font-label text-[10px] uppercase tracking-wider text-ember pointer-events-none">
            {isAr ? afterLabelAr : afterLabelEn}
          </span>
        </>
      )}

      <input
        type="range"
        min="8"
        max="92"
        value={percent}
        onChange={(e) => setPercent(Number(e.target.value))}
        aria-label={isAr ? "شريط مقارنة قبل وبعد" : "Before and after comparison slider"}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </div>
  );
}

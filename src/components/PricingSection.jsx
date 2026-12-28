import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "./Icon";
import KineticLabel from "./KineticLabel";
import { useStudio } from "../context/StudioContext";
import { HOME_PACKAGES, formatSAR } from "../data/studioData";

const VEHICLE_TABS = [
  { id: "sedan", en: "Sedan", ar: "سيدان" },
  { id: "suv", en: "SUV", ar: "دفع رباعي" },
  { id: "truck", en: "Truck", ar: "بيك أب / كبير" },
];

export default function PricingSection() {
  const { isAr, setSelectedBuild } = useStudio();
  const navigate = useNavigate();
  const [vehicleSize, setVehicleSize] = useState("sedan");
  const [mobilePkgIdx, setMobilePkgIdx] = useState(1);

  const handleChooseHomePackage = (pkg) => {
    setSelectedBuild({
      packageChoice: pkg.id === "full-armor" ? "full-armor" : pkg.id,
      vehicleClass: vehicleSize === "truck" ? "luxury" : vehicleSize,
      services:
        pkg.id === "essential-gloss"
          ? ["ceramic", "correction"]
          : pkg.id === "signature-shield"
            ? ["ppf", "ceramic", "correction", "interior"]
            : ["ppf", "ceramic", "correction", "tint", "wheels"],
      source: isAr ? pkg.nameAr : pkg.nameEn,
    });
    navigate("/contact");
  };

  return (
    <section className="bg-obsidian py-12 md:py-20 lg:py-28 relative overflow-hidden cv-auto">
      {/* Subtle overhead studio light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_0%,rgba(255,255,255,0.12)_0%,rgba(17,18,20,0)_70%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-page-margin">
        {/* Elevated White Studio Stage */}
        <div className="rounded-[28px] bg-surface text-on-surface p-6 sm:p-10 lg:p-14 shadow-2xl flex flex-col gap-10">
          {/* Top Centered Header */}
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span>{isAr ? "الباقات والأسعار" : "Pricing"}</span>
            </span>

            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.03em] text-balance">
              {isAr
                ? "حماية مصممة لكل سيارة"
                : "Protection Built for Every Drive"}
            </h2>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {isAr
                ? "أسعار واضحة بالريال السعودي دون أي رسوم خفية. اختر حجم سيارتك أدناه لمعرفة التكلفة الدقيقة."
                : "Whether it's a daily sedan or a weekend hypercar, pick your vehicle size for exact bay pricing in SAR."}
            </p>

            {/* Centered Vehicle Size Toggle */}
            <div
              role="tablist"
              aria-label={isAr ? "حجم السيارة" : "Vehicle size"}
              className="mt-2 inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant"
            >
              {VEHICLE_TABS.map((tab) => {
                const active = vehicleSize === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setVehicleSize(tab.id)}
                    className={
                      active
                        ? "px-5 py-2 rounded-full bg-obsidian text-on-obsidian font-body font-semibold text-label-lg transition-colors duration-200 shadow-sm"
                        : "px-5 py-2 rounded-full text-on-surface-variant font-body font-medium text-label-lg hover:text-on-surface transition-colors duration-200"
                    }
                  >
                    {isAr ? tab.ar : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Package Switcher (shows 1 clean card at a time on mobile) */}
          <div className="flex md:hidden items-center justify-center gap-1.5 p-1 rounded-full bg-surface-container border border-outline-variant">
            {HOME_PACKAGES.map((pkg, idx) => {
              const active = mobilePkgIdx === idx;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setMobilePkgIdx(idx)}
                  className={`flex-1 py-2 px-2 rounded-full font-body font-semibold text-[12px] transition-colors ${
                    active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-on-surface-variant"
                  }`}
                >
                  {isAr
                    ? pkg.nameAr.split(" ")[0]
                    : pkg.id === "essential-gloss"
                      ? "Essential"
                      : pkg.id === "signature-shield"
                        ? "Signature"
                        : "Full Armor"}
                </button>
              );
            })}
          </div>

          {/* Framed Frosted Pricing Tray */}
          <div className="rounded-3xl bg-surface-container/75 border border-outline-variant p-3 sm:p-4 flex flex-col gap-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 items-stretch">
              {HOME_PACKAGES.map((pkg, idx) => {
                const isPopular = pkg.popular;
                return (
                  <article
                    key={pkg.id}
                    className={`${
                      idx === mobilePkgIdx ? "flex" : "hidden md:flex"
                    } w-full rounded-2xl p-5 sm:p-7 flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 ${
                      isPopular
                        ? "bg-surface border-2 border-primary/35 shadow-xl relative"
                        : "bg-surface border border-outline-variant shadow-sm hover:border-outline"
                    }`}
                  >
                    <div className="flex flex-col gap-5">
                      <div className="flex items-start justify-between gap-3">
                        {/* Subtle Glowing Top-Left Icon Emblem */}
                        <span
                          className={`w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 ${
                            isPopular
                              ? "bg-gradient-to-br from-primary/20 via-ember/25 to-gold/30 text-primary border border-primary/25 shadow-sm"
                              : "bg-obsidian text-on-obsidian"
                          }`}
                        >
                          <Icon
                            name={
                              pkg.id === "essential-gloss"
                                ? "water_drop"
                                : pkg.id === "signature-shield"
                                  ? "shield"
                                  : "verified"
                            }
                            size={20}
                          />
                        </span>

                        {isPopular ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-[11px] font-semibold text-primary">
                            <Icon name="star" size={12} />
                            <span>{isAr ? "الأكثر طلباً" : "Most Popular"}</span>
                          </span>
                        ) : (
                          <span className="font-label text-[11px] text-on-surface-variant pt-1">
                            {isAr ? pkg.badgeAr : pkg.badgeEn}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1">
                        <h3 className="font-headline font-bold text-title-lg text-on-surface">
                          {isAr ? pkg.nameAr : pkg.nameEn}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {isAr ? pkg.badgeAr : pkg.badgeEn}
                        </p>
                      </div>

                      <div className="flex items-baseline gap-1.5 pb-4 border-b border-outline-variant">
                        <span className="font-display font-bold text-[34px] leading-none tabular-nums text-on-surface tracking-[-0.03em]">
                          {formatSAR(pkg.prices[vehicleSize], isAr ? "ar" : "en")}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {isAr ? "/ يبدأ من" : "/ starting"}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <span className="font-body font-semibold text-body-sm text-on-surface">
                          {isAr ? "تشمل الباقة:" : "What's included:"}
                        </span>
                        <ul className="flex flex-col gap-2.5 font-body text-body-sm text-on-surface-variant">
                          {(isAr ? pkg.featuresAr : pkg.featuresEn).map((feat) => (
                            <li key={feat} className="flex items-center gap-2.5">
                              <Icon name="check" size={16} className="text-primary shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChooseHomePackage(pkg)}
                      className={`group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-body font-semibold text-label-lg transition-colors duration-300 shadow-md ${
                        isPopular
                          ? "bg-primary text-on-primary hover:bg-obsidian hover:text-on-obsidian"
                          : "bg-obsidian text-on-obsidian hover:bg-primary hover:text-on-primary"
                      }`}
                    >
                      <KineticLabel
                        text={isAr ? "اختر هذه الباقة" : `Get ${pkg.nameEn}`}
                        hoverText={isAr ? "احجز الآن" : "Book This Tier"}
                      />
                      <Icon
                        name="arrow_forward"
                        size={17}
                        flipRtl
                        className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      />
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Bottom Consultation Glass Banner (Inspired by reference) */}
            <div className="rounded-2xl relative overflow-hidden border border-outline-variant p-6 sm:p-8 flex flex-col items-center text-center gap-4 bg-gradient-to-r from-[#FFF1E8] via-[#FCEBD9] to-[#F3F0EA]">
              <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                <img
                  src="/images/specialist-ppf.webp"
                  alt="AD CARS Specialist"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <span className="w-11 h-11 rounded-full bg-surface border-2 border-white text-on-surface inline-flex items-center justify-center shadow-sm">
                  <Icon name="call" size={18} />
                </span>
              </div>

              <div className="flex flex-col gap-1 max-w-md">
                <h3 className="font-headline font-bold text-title-lg text-on-surface">
                  {isAr
                    ? "غير متأكد أي باقة تناسب سيارتك؟"
                    : "Not sure which plan fits your car?"}
                </h3>
                <p className="hidden sm:block font-body text-body-sm text-on-surface-variant">
                  {isAr
                    ? "تفضل بزيارتنا في الكلابية للحصول على فحص مجاني لسماكة الطلاء وتوصية صادقة."
                    : "Drop by Al-Kilabiyah for a free ultrasonic paint depth check and honest bay quote."}
                </p>
              </div>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian text-on-obsidian font-body font-semibold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-300 shadow-md"
              >
                <KineticLabel
                  text={isAr ? "احجز فحصاً مجانياً" : "Book a Free Inspection"}
                  hoverText={isAr ? "تواصل معنا" : "Schedule Bay Visit"}
                />
                <Icon
                  name="arrow_forward"
                  size={17}
                  flipRtl
                  className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

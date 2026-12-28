import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { useStudio } from "../context/StudioContext";
import { PACKAGES, formatSAR } from "../data/studioData";

const SIZES = [
  { id: "sedan", en: "Sedan", ar: "سيدان" },
  { id: "suv", en: "SUV", ar: "دفع رباعي" },
  { id: "luxury", en: "Truck", ar: "شاحنة / جيب كبير" },
];

const COMPARISON_ROWS = [
  {
    labelEn: "Paint correction",
    labelAr: "تصحيح الطلاء",
    vals: ["1-stage", "2-stage", "3-stage"],
  },
  {
    labelEn: "Ceramic coating on paint",
    labelAr: "نانو سيراميك للطلاء",
    vals: ["2-year", "7-year", "7-year"],
  },
  {
    labelEn: "Paint protection film",
    labelAr: "أفلام حماية الطلاء",
    vals: ["—", "Full front", "Full body"],
  },
  {
    labelEn: "Interior leather coating",
    labelAr: "حماية الجلد الداخلي",
    vals: ["—", "Included", "Included"],
  },
  {
    labelEn: "Ceramic window tint",
    labelAr: "تظليل عازل حراري",
    vals: ["—", "—", "Included"],
  },
  {
    labelEn: "Written warranty",
    labelAr: "ضمان مكتوب",
    vals: ["2 years", "7 years", "10 years"],
  },
];

export default function PackagesPage() {
  const { isAr, setSelectedBuild } = useStudio();
  const navigate = useNavigate();
  const [tierSize, setTierSize] = useState("sedan");

  const corePackages = PACKAGES.filter((p) =>
    ["essential-gloss", "signature-shield", "full-armor"].includes(p.id)
  );

  const handleChoosePackage = (pkg) => {
    setSelectedBuild({
      packageChoice: pkg.id,
      vehicleClass: tierSize,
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
    <>
      <SubpageHero
        bgImage="/images/subpages/packages-hero.webp"
        breadcrumbEn="HOME / PACKAGES"
        breadcrumbAr="الرئيسية / الباقات"
        titleEn="Clear SAR pricing."
        titleAr="أسعار واضحة."
        accentEn="Zero guesswork."
        accentAr="بدون رسوم خفية."
        subtitleEn="Pick Sedan, SUV, or Truck to see exact starting prices, warranty years, and what’s included."
        subtitleAr="اختر فئة سيارتك لمعرفة السعر بالريال السعودي، مدة الضمان، وتفاصيل كل باقة."
        stats={[
          { labelEn: "CURRENCY", labelAr: "العملة", valueEn: "Transparent SAR Pricing", valueAr: "أسعار واضحة بالريال" },
          { labelEn: "WARRANTY", labelAr: "الضمان", valueEn: "2 to 10 Years Written", valueAr: "ضمان مكتوب حتى 10 سنوات" },
          { labelEn: "VEHICLE SIZES", labelAr: "الفئات", valueEn: "Sedan · SUV · Truck", valueAr: "سيدان · دفع رباعي · جيب" },
          { labelEn: "INSPECTION", labelAr: "الفحص", valueEn: "Complimentary Intake", valueAr: "فحص مبدئي مجاني" },
        ]}
      />

      {/* 01 / PACKAGES */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                {isAr ? "01 / الباقات" : "01 / PACKAGES"}
              </span>
              <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.02em]">
                {isAr ? "اختر مستوى الحماية." : "Pick your level of armor."}
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-surface-container border border-outline-variant w-fit">
              {SIZES.map((s) => {
                const active = tierSize === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTierSize(s.id)}
                    className={`px-4 py-2 rounded-full font-body font-semibold text-label-lg transition-colors duration-200 ${
                      active
                        ? "bg-obsidian text-on-obsidian"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {isAr ? s.ar : s.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {corePackages.map((pkg) => {
              const isFeatured = pkg.id === "signature-shield";
              const price = pkg.prices?.[tierSize] ?? pkg.prices?.sedan ?? 0;
              return (
                <article
                  key={pkg.id}
                  className={`rounded-3xl p-7 md:p-8 flex flex-col justify-between gap-8 border transition-transform duration-300 hover:-translate-y-1 ${
                    isFeatured
                      ? "bg-obsidian text-on-obsidian border-ember/50 shadow-xl"
                      : "bg-surface-container text-on-surface border-outline-variant"
                  }`}
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-label text-[11px] uppercase tracking-wider ${
                          isFeatured ? "text-ember" : "text-on-surface-variant"
                        }`}
                      >
                        {isAr ? pkg.warrantyAr : pkg.warrantyEn}
                      </span>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-ember/20 border border-ember/40 font-label text-[10px] uppercase tracking-wider text-ember">
                          {isAr ? "الأكثر طلباً" : "POPULAR"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline font-semibold text-headline-md">
                        {isAr ? pkg.nameAr : pkg.nameEn}
                      </h3>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span
                          className={`font-body text-body-sm ${
                            isFeatured ? "text-obsidian-muted" : "text-on-surface-variant"
                          }`}
                        >
                          {isAr ? "تبدأ من" : "from"}
                        </span>
                        <span className="font-display font-medium text-display-lg tabular-nums tracking-[-0.02em]">
                          {formatSAR(price)}
                        </span>
                      </div>
                    </div>

                    <ul
                      className={`pt-5 border-t flex flex-col gap-3 ${
                        isFeatured ? "border-obsidian-outline" : "border-outline-variant"
                      }`}
                    >
                      {(isAr ? pkg.featuresAr : pkg.featuresEn).slice(0, 4).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 font-body text-body-md">
                          <Check size={16} className="text-ember shrink-0 mt-1" />
                          <span className={isFeatured ? "text-obsidian-muted" : "text-on-surface-variant"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoosePackage(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-body font-semibold text-label-lg transition-colors duration-200 ${
                      isFeatured
                        ? "bg-primary text-on-primary hover:bg-ember hover:text-obsidian"
                        : "bg-obsidian text-on-obsidian hover:bg-primary hover:text-on-primary"
                    }`}
                  >
                    <span>{isAr ? "اختر الباقة" : "Choose Package"}</span>
                    <ArrowRight size={17} className={isAr ? "rotate-180" : ""} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 / SIDE BY SIDE COMPARISON TABLE */}
      <section className="bg-surface pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
              {isAr ? "02 / مقارنة شاملة" : "02 / SIDE BY SIDE"}
            </span>
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.02em]">
              {isAr ? "قارن بين الباقات." : "Compare every package."}
            </h2>
          </div>

          <div className="rounded-3xl border border-outline-variant overflow-x-auto bg-surface">
            <table className="w-full min-w-[640px] text-start border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container/60">
                  <th className="py-4 px-6 text-start font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {isAr ? "المشمول في الباقة" : "WHAT’S INCLUDED"}
                  </th>
                  <th className="py-4 px-6 text-start font-headline font-semibold text-title-md text-on-surface">
                    {isAr ? "اللمعان الأساسي" : "Essential Gloss"}
                  </th>
                  <th className="py-4 px-6 text-start font-headline font-semibold text-title-md text-primary">
                    {isAr ? "درع التوقيع" : "Signature Shield"}
                  </th>
                  <th className="py-4 px-6 text-start font-headline font-semibold text-title-md text-on-surface">
                    {isAr ? "الدرع الكامل" : "Full Armor"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b last:border-b-0 border-outline-variant"
                  >
                    <td className="py-4 px-6 font-body text-body-md text-on-surface">
                      {isAr ? row.labelAr : row.labelEn}
                    </td>
                    {row.vals.map((val, i) => (
                      <td
                        key={i}
                        className={`py-4 px-6 font-body text-body-md tabular-nums ${
                          val === "Included"
                            ? "text-primary font-medium"
                            : val === "—"
                              ? "text-on-surface-variant/60"
                              : "text-on-surface-variant"
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

import React, { useState } from "react";
import SubpageHero from "../components/SubpageHero";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { useStudio } from "../context/StudioContext";

const FILTERS = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "ppf", en: "PPF", ar: "حماية الطلاء" },
  { id: "exterior", en: "Ceramic", ar: "نانو سيراميك" },
  { id: "tinting", en: "Tint", ar: "تظليل حراري" },
  { id: "correction", en: "Correction", ar: "تصحيح الطلاء" },
];

const GALLERY_BUILDS = [
  {
    id: "g-exterior-suv",
    category: "exterior",
    tagEn: "EXTERIOR DECON · 9H CERAMIC",
    tagAr: "تنظيف عميق · نانو سيراميك 9H",
    titleEn: "Black Luxury SUV",
    titleAr: "دفع رباعي أسود فاخر",
    metaEn: "Desert dust removal & hydrophobic ceramic seal",
    metaAr: "إزالة أتربة الصحراء وحماية سيراميك طاردة للماء",
    beforeImage: "/images/results/exterior-suv-before.webp",
    afterImage: "/images/results/exterior-suv-after.webp",
    beforeLabelEn: "BEFORE",
    afterLabelEn: "AFTER",
  },
  {
    id: "g-ppf-stealth",
    category: "ppf",
    tagEn: "XPEL STEALTH · 8.5 MIL",
    tagAr: "حماية ساتان مطفي · 8.5 ميل",
    titleEn: "BMW M4 Stealth Conversion",
    titleAr: "بي إم دبليو M4 حماية مطفي",
    metaEn: "Factory gloss to satin-matte self-healing TPU",
    metaAr: "تحويل من لامع إلى ساتان مطفي ذاتي الإصلاح",
    beforeImage: "/images/results/ppf-stealth-before.webp",
    afterImage: "/images/results/ppf-stealth-after.webp",
    beforeLabelEn: "GLOSS",
    afterLabelEn: "STEALTH",
  },
  {
    id: "g-correction-911",
    category: "correction",
    tagEn: "3-STAGE CORRECTION · 9H",
    tagAr: "تصحيح 3 مراحل · نانو 9H",
    titleEn: "Porsche 911 Hood Restoration",
    titleAr: "تصحيح طلاء كبوت بورش 911",
    metaEn: "Swirl elimination & ultrasonic panel inspection",
    metaAr: "إزالة دوائر الغسيل وفحص رقمي للسماكة",
    beforeImage: "/images/results/correction-911-before.webp",
    afterImage: "/images/results/correction-911-after.webp",
    beforeLabelEn: "SWIRLED",
    afterLabelEn: "CORRECTED",
  },
  {
    id: "g-tint-bentayga",
    category: "tinting",
    tagEn: "CERAMIC TINT · SHADE 02",
    tagAr: "تظليل حراري · درجة 02",
    titleEn: "Bentley Bentayga Thermal Tint",
    titleAr: "بنتلي بنتايجا تظليل نانو سيراميك",
    metaEn: "60% heat-rejection Saudi-compliant ceramic film",
    metaAr: "عزل حراري 60% مطابق للأنظمة المرورية",
    beforeImage: "/images/results/tint-bentayga-before.webp",
    afterImage: "/images/results/tint-bentayga-after.webp",
    beforeLabelEn: "CLEAR",
    afterLabelEn: "TINTED",
  },
  {
    id: "g-headlight",
    category: "exterior",
    tagEn: "HEADLIGHT RESTORATION",
    tagAr: "تلميع واستعادة الأنوار",
    titleEn: "Oxidized Lens Restoration",
    titleAr: "استعادة صفاء عدسات الأنوار",
    metaEn: "UV wet sanding & ceramic lens coating",
    metaAr: "معالجة الاصفرار وطبقة حماية UV",
    beforeImage: "/images/results/exterior-headlight-before.webp",
    afterImage: "/images/results/exterior-headlight-after.webp",
    beforeLabelEn: "OXIDIZED",
    afterLabelEn: "CLEAR",
  },
  {
    id: "g-ppf-chips",
    category: "ppf",
    tagEn: "FRONT BUMPER ARMOR · PPF",
    tagAr: "حماية الواجهة · PPF",
    titleEn: "Porsche Stone Chip Shield",
    titleAr: "بورش حماية الصدام من الحصى",
    metaEn: "Highway sand & gravel impact protection",
    metaAr: "حماية فعالة ضد سافي الطرق والحصى",
    beforeImage: "/images/results/ppf-chips-before.webp",
    afterImage: "/images/results/ppf-chips-after.webp",
    beforeLabelEn: "CHIPPED",
    afterLabelEn: "PROTECTED",
  },
];

export default function GalleryPage() {
  const { isAr } = useStudio();
  const [filter, setFilter] = useState("all");

  const visible =
    filter === "all"
      ? GALLERY_BUILDS
      : GALLERY_BUILDS.filter((item) => item.category === filter);

  return (
    <>
      <SubpageHero
        bgImage="/images/subpages/gallery-hero.webp"
        breadcrumbEn="HOME / GALLERY"
        breadcrumbAr="الرئيسية / المعرض"
        titleEn="Before & after."
        titleAr="قبل وبعد."
        accentEn="See the finish."
        accentAr="شاهد الفرق بنفسك."
        subtitleEn="Drag the slider on any car below to compare swirls, rock chips, and clear glass against our finished work."
        subtitleAr="اسحب الشريط على أي سيارة بالأسفل لمقارنة الدوائر والحصى والزجاج قبل وبعد العمل."
        stats={[
          { labelEn: "COMPARISONS", labelAr: "المقارنات", valueEn: "Interactive Before / After", valueAr: "مقارنة تفاعلية قبل / بعد" },
          { labelEn: "CATEGORIES", labelAr: "الأقسام", valueEn: "PPF · Ceramic · Tint", valueAr: "حماية · نانو · تظليل" },
          { labelEn: "TURNAROUND", labelAr: "مدة التنفيذ", valueEn: "1 to 5 Studio Days", valueAr: "من يوم إلى 5 أيام" },
          { labelEn: "DOCUMENTATION", labelAr: "التوثيق", valueEn: "WhatsApp Stage Photos", valueAr: "تحديثات بالصور عبر واتساب" },
        ]}
      />

      {/* 01 / PROJECTS WITH INTERACTIVE SLIDERS */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                {isAr ? "01 / المشاريع" : "01 / PROJECTS"}
              </span>
              <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.02em]">
                {isAr ? "أعمالنا قبل وبعد." : "Recent studio builds."}
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-surface-container border border-outline-variant w-fit">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`px-4 py-1.5 rounded-full font-body font-semibold text-label-lg transition-colors duration-200 ${
                      active
                        ? "bg-obsidian text-on-obsidian"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {isAr ? f.ar : f.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-outline-variant bg-surface overflow-hidden flex flex-col"
              >
                <BeforeAfterSlider
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  alt={isAr ? item.titleAr : item.titleEn}
                  heightClass="h-56 sm:h-60"
                  showLabels
                  beforeLabelEn={item.beforeLabelEn}
                  afterLabelEn={item.afterLabelEn}
                />
                <div className="p-6 flex flex-col gap-1.5">
                  <span className="font-label text-[10px] uppercase tracking-wider text-primary">
                    {isAr ? item.tagAr : item.tagEn}
                  </span>
                  <h3 className="font-headline font-semibold text-title-lg text-on-surface">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {isAr ? item.metaAr : item.metaEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / FEATURED BUILD SPOTLIGHT */}
      <section className="bg-obsidian text-on-obsidian py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-obsidian-outline">
            <img
              src="/images/subpages/gallery-gt3.webp"
              alt="Porsche 911 GT3 Touring inside NINE ROAD studio bay"
              loading="lazy"
              decoding="async"
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-sm uppercase tracking-wider text-ember">
              {isAr ? "02 / عمل مميز" : "02 / FEATURED BUILD"}
            </span>
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg tracking-[-0.02em]">
              Porsche 911 GT3 Touring
            </h2>
            <p className="font-body text-body-md text-obsidian-muted leading-relaxed">
              {isAr
                ? "تم تغليف كامل الواجهة الأمامية بأفلام حماية ذاتية الإصلاح بسماكة 8.5 ميل، مع تطبيق نانو سيراميك 7 سنوات لباقي البودي."
                : "Track days and RIYADH highway miles. We wrapped every forward-facing panel in 8.5-mil film and sealed the rest in 7-year ceramic."}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-obsidian-outline">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[10px] uppercase tracking-wider text-obsidian-muted">
                  {isAr ? "الحماية" : "FILM"}
                </span>
                <span className="font-body font-semibold text-title-md">
                  {isAr ? "واجهة أمامية 8.5 ميل" : "Full-front PPF, 8.5 mil"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-[10px] uppercase tracking-wider text-obsidian-muted">
                  {isAr ? "النانو" : "COATING"}
                </span>
                <span className="font-body font-semibold text-title-md">
                  {isAr ? "نانو سيراميك 7 سنوات" : "7-year ceramic"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-[10px] uppercase tracking-wider text-obsidian-muted">
                  {isAr ? "التلميع" : "CORRECTION"}
                </span>
                <span className="font-body font-semibold text-title-md">
                  {isAr ? "تصحيح مرحلتين" : "2-stage polish"}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-[10px] uppercase tracking-wider text-obsidian-muted">
                  {isAr ? "المدة" : "TIME IN BAY"}
                </span>
                <span className="font-body font-semibold text-title-md">
                  {isAr ? "4 أيام عمل" : "4 days"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

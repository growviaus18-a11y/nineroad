import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ExternalLink, Maximize2, X } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import KineticLabel from "./KineticLabel";
import { useStudio } from "../context/StudioContext";
import { STUDIO_BUSINESS } from "../data/studioData";

const RESULT_TABS = [
  { id: "all", en: "ALL", ar: "الكل" },
  { id: "exterior", en: "EXTERIOR", ar: "العناية الخارجية" },
  { id: "correction", en: "PAINT CORRECTION", ar: "تصحيح الطلاء" },
  { id: "ppf", en: "PPF", ar: "حماية الطلاء" },
  { id: "tinting", en: "TINTING", ar: "التظليل الحراري" },
];

const STUDIO_BUILDS = [
  {
    id: "ba-exterior-suv",
    categories: ["exterior"],
    beforeImage: "/images/results/exterior-suv-before.webp",
    afterImage: "/images/results/exterior-suv-after.webp",
    beforeLabelEn: "BEFORE",
    beforeLabelAr: "قبل",
    afterLabelEn: "AFTER",
    afterLabelAr: "بعد",
    tagEn: "EXTERIOR DECON & CERAMIC",
    tagAr: "غسيل تفصيلي + نانو سيراميك",
    titleEn: "Desert Dust Removal & 9H Gloss Seal",
    titleAr: "إزالة أتربة الصحراء وتلميع نانو سيراميك",
    metaEn: "Black Luxury SUV · Al-Kilabiyah Bay",
    metaAr: "دفع رباعي فاخر · مركز الكلابية",
    notesEn:
      "Multi-stage foam pre-wash, iron & clay decontamination, and hydrophobic 9H ceramic finish restoring deep black mirror reflections.",
    notesAr:
      "غسيل رغوي متعدد المراحل وإزالة للشوائب والترسبات مع تطبيق نانو سيراميك 9H لاستعادة عمق اللون الأسود.",
    serviceId: "ceramic",
  },
  {
    id: "ba-correction-911",
    categories: ["correction", "exterior"],
    beforeImage: "/images/results/correction-911-before.webp",
    afterImage: "/images/results/correction-911-after.webp",
    beforeLabelEn: "SWIRLED",
    beforeLabelAr: "قبل التصحيح",
    afterLabelEn: "CORRECTED",
    afterLabelAr: "بعد التصحيح",
    tagEn: "3-STAGE PAINT CORRECTION",
    tagAr: "تصحيح 3 مراحل",
    titleEn: "Porsche 911 Hood Swirl Elimination",
    titleAr: "إزالة دوائر الغسيل من كبوت بورش 911",
    metaEn: "Ultrasonic Measured · Rupes Polish",
    metaAr: "قياس سماكة رقمي · تلميع Rupes",
    notesEn:
      "Every panel measured prior to multi-stage machine polishing under high-CRI LED inspection bars to remove swirls and restore optical clarity.",
    notesAr:
      "تم قياس سماكة الطلاء قبل التلميع متعدد المراحل تحت إضاءة LED لاستعادة صفاء المرآة وإزالة الدوائر.",
    serviceId: "correction",
  },
  {
    id: "ba-ppf-stealth",
    categories: ["ppf", "exterior"],
    beforeImage: "/images/results/ppf-stealth-before.webp",
    afterImage: "/images/results/ppf-stealth-after.webp",
    beforeLabelEn: "GLOSS PAINT",
    beforeLabelAr: "لامع أصلي",
    afterLabelEn: "STEALTH PPF",
    afterLabelAr: "حماية مطفي",
    tagEn: "XPEL STEALTH · 8.5 MIL",
    tagAr: "حماية مطفي ساتان 8.5 ميل",
    titleEn: "Factory Gloss to Satin Stealth PPF",
    titleAr: "تحويل اللمعان إلى ساتان مطفي بحماية PPF",
    metaEn: "BMW M4 · Self-Healing TPU",
    metaAr: "بي إم دبليو M4 · يوريثان ذاتي الإصلاح",
    notesEn:
      "Transforms glossy factory paint into a velvety satin-matte finish while adding 8.5 mil self-healing urethane stone-chip defense.",
    notesAr:
      "تحويل طلاء المصنع اللامع إلى مظهر ساتان مطفي أنيق مع طبقة حماية بسمك 8.5 ميل ضد الحصى والخدوش.",
    serviceId: "ppf",
  },
  {
    id: "ba-tint-bentayga",
    categories: ["tinting", "exterior"],
    beforeImage: "/images/results/tint-bentayga-before.webp",
    afterImage: "/images/results/tint-bentayga-after.webp",
    beforeLabelEn: "CLEAR GLASS",
    beforeLabelAr: "زجاج شفاف",
    afterLabelEn: "CERAMIC TINT",
    afterLabelAr: "تظليل حراري",
    tagEn: "SAUDI-COMPLIANT TINT",
    tagAr: "تظليل مطابق للأنظمة",
    titleEn: "Bentayga 60% Thermal Ceramic Tint",
    titleAr: "تظليل نانو سيراميك بعزل حراري 60%",
    metaEn: "99% UV Block · Shade 02",
    metaAr: "عزل أشعة فوق بنفسجية 99% · درجة 02",
    notesEn:
      "Plotter-cut nano-ceramic film delivering 60% heat rejection and crisp daytime privacy while preserving clear night visibility.",
    notesAr:
      "قص إلكتروني دقيق لأفلام النانو سيراميك يعزل الحرارة ويحافظ على وضوح الرؤية الليلية.",
    serviceId: "tint",
  },
  {
    id: "ba-exterior-headlight",
    categories: ["exterior", "correction"],
    beforeImage: "/images/results/exterior-headlight-before.webp",
    afterImage: "/images/results/exterior-headlight-after.webp",
    beforeLabelEn: "OXIDIZED",
    beforeLabelAr: "بهتان وصفار",
    afterLabelEn: "RESTORED",
    afterLabelAr: "استعادة كاملة",
    tagEn: "HEADLIGHT RESTORATION",
    tagAr: "تلميع واستعادة الأنوار",
    titleEn: "Yellowed Lens to Crystal Clarity",
    titleAr: "استعادة صفاء عدسة الأنوار الأمامية",
    metaEn: "UV Sanding · Ceramic Lens Seal",
    metaAr: "صنفرة وتلميع · طبقة حماية UV",
    notesEn:
      "Multi-grit wet sanding, optical compounding, and UV-resistant ceramic sealing to eliminate yellowing and maximize night beam output.",
    notesAr:
      "معالجة الاصفرار والأكسدة مع طبقة حماية ضد الأشعة فوق البنفسجية لإنارة ليلية واضحة.",
    serviceId: "correction",
  },
  {
    id: "ba-ppf-chips",
    categories: ["ppf"],
    beforeImage: "/images/results/ppf-chips-before.webp",
    afterImage: "/images/results/ppf-chips-after.webp",
    beforeLabelEn: "ROCK CHIPS",
    beforeLabelAr: "تأثير الحصى",
    afterLabelEn: "PROTECTED",
    afterLabelAr: "بعد الحماية",
    tagEn: "FRONT BUMPER ARMOR",
    tagAr: "حماية الصدام الأمامي",
    titleEn: "Highway Sand & Stone Chip Defense",
    titleAr: "حماية الواجهة من الرمال والحصى",
    metaEn: "Chalk Porsche · 8.5 mil Clear PPF",
    metaAr: "بورش · حماية شفافة 8.5 ميل",
    notesEn:
      "Stops desert highway sand pitting and gravel nicks before they reach factory clear coat, backed by up to a 10-year warranty.",
    notesAr:
      "يمنع آثار سافي الطرق والحصى من الوصول لطلاء المصنع مع ضمان يصل إلى 10 سنوات.",
    serviceId: "ppf",
  },
  {
    id: "ba-tint-m4",
    categories: ["tinting"],
    beforeImage: "/images/results/tint-m4-before.webp",
    afterImage: "/images/results/tint-m4-after.webp",
    beforeLabelEn: "UNTINTED",
    beforeLabelAr: "بدون تظليل",
    afterLabelEn: "60% TINT",
    afterLabelAr: "تظليل 60%",
    tagEn: "NANO-CERAMIC FILM",
    tagAr: "فيلم نانو سيراميك",
    titleEn: "BMW M4 Heat & Glare Rejection",
    titleAr: "عزل حراري للزجاج الجانبي والأمامي",
    metaEn: "Zero Signal Block · 01 / 02 Shades",
    metaAr: "لا يحجب الشبكة · درجات 01 و 02",
    notesEn:
      "Metal-free ceramic construction rejects harsh desert infrared heat without interfering with GPS, phone, or key-fob signals.",
    notesAr:
      "تقنية خالية من المعادن تعزل الحرارة دون التأثير على إشارات الجوال أو نظام الملاحة.",
    serviceId: "tint",
  },
];

export default function RealResultsSection() {
  const { isAr, setSelectedBuild } = useStudio();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [activeBuild, setActiveBuild] = useState(null);

  const visible =
    filter === "all"
      ? STUDIO_BUILDS.slice(0, 6)
      : STUDIO_BUILDS.filter((item) => item.categories.includes(filter));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && activeBuild) setActiveBuild(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeBuild]);

  const handleBookBuild = (build) => {
    setSelectedBuild({
      packageChoice: "custom",
      vehicleClass: "sedan",
      services: [build.serviceId],
      source: isAr ? build.titleAr : build.titleEn,
    });
    setActiveBuild(null);
    navigate("/contact");
  };

  return (
    <section className="bg-surface-container py-14 md:py-24 lg:py-28 cv-auto">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-8 md:gap-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-primary">
              {isAr ? "أعمال المركز" : "OUR WORK"}
            </span>
            <h2 className="font-display font-extrabold text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.03em] uppercase">
              {isAr ? "نتائج حقيقية" : "REAL RESULTS"}
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 max-w-sm">
            <p className="font-body text-body-md text-on-surface-variant md:text-end">
              {isAr
                ? "اسحب الشريط في أي بطاقة لمقارنة النتيجة قبل وبعد، أو شاهد أكثر من 58 صورة حقيقية على خرائط جوجل."
                : "Drag the handle on any card to compare before and after — or inspect 58+ real customer photos on Google Maps."}
            </p>
            <a
              href={STUDIO_BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body font-semibold text-label-lg text-primary hover:opacity-80 transition-opacity"
            >
              <span>{isAr ? "شاهد 58 صورة على خرائط جوجل" : "See 58+ Real Photos on Google"}</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Underline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-6 border-b border-outline-variant">
          {RESULT_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`pb-3 font-label text-label-sm uppercase tracking-wider border-b-2 transition-colors duration-200 ${
                  active
                    ? "border-primary text-on-surface font-semibold"
                    : "border-transparent text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {isAr ? tab.ar : tab.en}
              </button>
            );
          })}
        </div>

        {/* Interactive Before/After Slider Grid (top 2 on mobile when ALL) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((build, idx) => (
            <article
              key={build.id}
              className={`animate-card-in group rounded-2xl bg-surface border border-outline-variant overflow-hidden flex-col hover:border-primary/60 hover:shadow-lg transition-all duration-300 ${
                filter === "all" && idx >= 2 ? "hidden md:flex" : "flex"
              }`}
            >
              <div className="relative w-full">
                <BeforeAfterSlider
                  beforeImage={build.beforeImage}
                  afterImage={build.afterImage}
                  alt={isAr ? build.titleAr : build.titleEn}
                  heightClass="h-56 sm:h-60"
                  showLabels
                  beforeLabelEn={build.beforeLabelEn}
                  beforeLabelAr={build.beforeLabelAr}
                  afterLabelEn={build.afterLabelEn}
                  afterLabelAr={build.afterLabelAr}
                />
                <button
                  type="button"
                  onClick={() => setActiveBuild(build)}
                  aria-label={isAr ? "تكبير المقارنة" : "Expand comparison"}
                  className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-obsidian/80 border border-on-obsidian/20 text-on-obsidian inline-flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors"
                >
                  <Maximize2 size={14} />
                </button>
              </div>

              <div className="p-5 flex flex-col gap-1.5 w-full">
                <span className="font-label text-[10px] uppercase tracking-wider text-primary">
                  {isAr ? build.tagAr : build.tagEn}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveBuild(build)}
                  className="text-start font-headline font-bold text-title-md text-on-surface group-hover:text-primary transition-colors"
                >
                  {isAr ? build.titleAr : build.titleEn}
                </button>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {isAr ? build.metaAr : build.metaEn}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian text-on-obsidian font-body font-semibold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-300"
          >
            <KineticLabel
              text={isAr ? "عرض المعرض الكامل" : "View Full Gallery"}
              hoverText={isAr ? "شاهد جميع الأعمال" : "Inspect All Builds"}
            />
            <ArrowRight
              size={18}
              className={`transition-transform duration-300 group-hover:translate-x-1 ${
                isAr ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
          </Link>
        </div>
      </div>

      {/* Build Detail Lightbox with Interactive Slider */}
      {activeBuild && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setActiveBuild(null)}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-obsidian text-on-obsidian border border-obsidian-outline overflow-hidden shadow-2xl animate-card-in"
          >
            <div className="relative">
              <BeforeAfterSlider
                beforeImage={activeBuild.beforeImage}
                afterImage={activeBuild.afterImage}
                alt={isAr ? activeBuild.titleAr : activeBuild.titleEn}
                heightClass="h-64 sm:h-80"
                showLabels
                beforeLabelEn={activeBuild.beforeLabelEn}
                beforeLabelAr={activeBuild.beforeLabelAr}
                afterLabelEn={activeBuild.afterLabelEn}
                afterLabelAr={activeBuild.afterLabelAr}
              />
              <button
                type="button"
                onClick={() => setActiveBuild(null)}
                aria-label={isAr ? "إغلاق" : "Close"}
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-obsidian/85 border border-on-obsidian/20 inline-flex items-center justify-center text-on-obsidian hover:bg-obsidian"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-ember">
                {isAr ? activeBuild.tagAr : activeBuild.tagEn}
              </span>
              <h3 className="font-headline font-bold text-headline-md text-on-obsidian">
                {isAr ? activeBuild.titleAr : activeBuild.titleEn}
              </h3>
              <p className="font-body text-body-md text-obsidian-muted leading-relaxed">
                {isAr ? activeBuild.notesAr : activeBuild.notesEn}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-obsidian-outline">
                <span className="font-body text-body-sm text-obsidian-muted">
                  {isAr ? activeBuild.metaAr : activeBuild.metaEn}
                </span>
                <button
                  type="button"
                  onClick={() => handleBookBuild(activeBuild)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-gold hover:text-obsidian font-body font-semibold text-label-lg transition-colors duration-300"
                >
                  <KineticLabel
                    text={isAr ? "احجز نفس الخدمة" : "Book Similar Build"}
                    hoverText={isAr ? "احجز الآن" : "Reserve Bay"}
                  />
                  <ArrowRight size={17} className={isAr ? "rotate-180" : ""} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

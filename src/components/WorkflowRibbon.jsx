import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ScanSearch,
  Droplets,
  Disc,
  ShieldCheck,
  Sparkles,
  Camera,
  Clock,
  ArrowRight,
} from "lucide-react";
import KineticLabel from "./KineticLabel";
import { useStudio } from "../context/StudioContext";

const BAY_STAGES = [
  {
    id: "inspect",
    Icon: ScanSearch,
    titleEn: "Ultrasonic Inspection",
    titleAr: "الفحص الرقمي للطلاء",
    durationEn: "30 mins",
    durationAr: "30 دقيقة",
    descEn:
      "We measure clear-coat thickness on every panel under high-CRI studio lighting and log existing stone chips or dents before touching the paint.",
    descAr:
      "نقيس سماكة الطلاء على كل قطعة تحت إضاءة الفحص الدقيقة ونسجل أي ملاحظات قبل البدء.",
    specEn: "Ultrasonic Depth Log · Panel-by-Panel",
    specAr: "تقرير رقمي لسماكة الطلاء",
    image: "/images/specialist-ppf.webp",
  },
  {
    id: "decontaminate",
    Icon: Droplets,
    titleEn: "Decon & Clay Prep",
    titleAr: "التنظيف وإزالة الشوائب",
    durationEn: "2 hours",
    durationAr: "ساعتان",
    descEn:
      "pH-neutral snow foam, iron fallout dissolution, and fine-grade clay bar decontamination strip embedded desert grit safely from the clear coat.",
    descAr:
      "غسيل رغوي متعادل وإزالة الشوائب المعدنية والرمال العالقة بالطين الطبي المتخصص.",
    specEn: "pH-Neutral Bath · Zero Abrasion",
    specAr: "غسيل متعادل وإزالة رواسب الحديد",
    image: "/images/film-beading.webp",
  },
  {
    id: "correct",
    Icon: Disc,
    titleEn: "Multi-Stage Correction",
    titleAr: "تلميع وتصحيح الطلاء",
    durationEn: "4–8 hours",
    durationAr: "4–8 ساعات",
    descEn:
      "Precision rotary and dual-action Rupes machine polishing removes swirl marks, wash haze, and micro-marring so protection locks over a true mirror finish.",
    descAr:
      "تلميع متعدد المراحل بأجهزة Rupes لإزالة الدوائر والبهتان قبل تطبيق طبقة الحماية.",
    specEn: "Rupes BigFoot · Swirl Elimination",
    specAr: "أجهزة Rupes · إزالة الدوائر بنسبة عالية",
    image: "/images/service-correction.webp",
  },
  {
    id: "protect",
    Icon: ShieldCheck,
    titleEn: "Clean-Bay Installation",
    titleAr: "التركيب في غرفة معزولة",
    durationEn: "1–2 days",
    durationAr: "1–2 يوم",
    descEn:
      "Wrapped-edge 8.5 mil PPF, 9H ceramic coating, or Saudi-compliant thermal tint applied inside our dust-filtered Al-Kilabiyah bay.",
    descAr:
      "تطبيق أفلام حماية 8.5 ميل أو نانو سيراميك 9H أو تظليل حراري داخل غرف معزولة عن الغبار.",
    specEn: "Dust-Filtered Bay · Wrapped Edges",
    specAr: "غرف معزولة عن الغبار · تغليف الحواف",
    image: "/images/service-ppf.webp",
  },
  {
    id: "deliver",
    Icon: Sparkles,
    titleEn: "IR Cure & Handover",
    titleAr: "التثبيت وتسليم الضمان",
    durationEn: "Final QC",
    durationAr: "الفحص النهائي",
    descEn:
      "Infrared lamp curing, edge inspection under daylight LEDs, and registered manufacturer warranty handover with wash-care guidance.",
    descAr:
      "تثبيت بالأشعة تحت الحمراء وفحص نهائي شامل مع تسليم شهادة الضمان وإرشادات العناية.",
    specEn: "IR Cured · Registered Warranty Card",
    specAr: "معالجة حرارية · كرت ضمان رسمي",
    image: "/images/before-after-911.webp",
  },
];

export default function WorkflowRibbon() {
  const { isAr } = useStudio();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = BAY_STAGES[activeIdx];

  return (
    <section className="bg-obsidian text-on-obsidian py-14 md:py-24 lg:py-32 relative overflow-x-clip cv-auto">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-8 md:gap-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md text-ember">
              {isAr ? "خطوات العمل داخل المركز" : "Studio Workflow"}
            </span>
            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-obsidian tracking-[-0.03em] text-balance">
              {isAr ? "خمس مراحل دقيقة لكل سيارة" : "Five disciplined stages on every build"}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <p className="font-body text-body-md text-obsidian-muted lg:text-end leading-relaxed">
              {isAr
                ? "اضغط على أي مرحلة لاستعراض تفاصيل العمل في مركز الكلابية. نرسل لك صوراً واضحة عبر واتساب بعد كل مرحلة."
                : "Select any stage below to inspect what happens inside our Al-Kilabiyah bay — with WhatsApp photo updates sent at every step."}
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface text-on-surface font-body font-bold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-300"
            >
              <KineticLabel
                text={isAr ? "احجز موعدك الآن" : "Book Your Detail"}
                hoverText={isAr ? "تثبيت الموعد" : "Reserve Bay"}
              />
              <ArrowRight
                size={17}
                strokeWidth={2}
                className={`transition-transform duration-300 group-hover:translate-x-1 ${
                  isAr ? "rotate-180 group-hover:-translate-x-1" : ""
                }`}
              />
            </Link>
          </div>
        </div>

        {/* Mobile Clean 5-Step List (no images on mobile) */}
        <div className="flex flex-col divide-y divide-obsidian-outline border-t border-b border-obsidian-outline lg:hidden">
          {BAY_STAGES.map((stage) => {
            const StageIcon = stage.Icon;
            return (
              <div key={stage.id} className="py-4 flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-obsidian-elevated border border-obsidian-outline text-primary inline-flex items-center justify-center shrink-0 mt-0.5">
                  <StageIcon size={17} strokeWidth={1.7} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-label text-[11px] text-ember">{stage.num}</span>
                    <h3 className="font-headline font-semibold text-title-md text-white">
                      {isAr ? stage.titleAr : stage.titleEn}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                    {isAr ? stage.descAr : stage.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Interactive 2-Column Architectural Stage Rail + Live Bay Preview */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Mobile Compact Horizontal Stage Tabs (no ugly scrollbar) */}
          <div className="flex lg:hidden overflow-x-auto no-scrollbar gap-2 pb-1 -mx-page-margin px-page-margin">
            {BAY_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              const StageIcon = stage.Icon;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full border font-body text-label-sm transition-colors ${
                    active
                      ? "bg-primary border-primary text-white font-semibold"
                      : "bg-obsidian-elevated border-obsidian-outline text-obsidian-muted"
                  }`}
                >
                  <StageIcon size={15} strokeWidth={1.7} />
                  <span>{isAr ? stage.titleAr : stage.titleEn}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop Left Interactive Stage Selector */}
          <div className="hidden lg:flex lg:col-span-5 flex-col border-t border-obsidian-outline">
            {BAY_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              const StageIcon = stage.Icon;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`relative text-start py-5 px-4 border-b border-obsidian-outline transition-colors duration-200 flex items-start gap-4 ${
                    active ? "bg-obsidian-elevated/90" : "hover:bg-obsidian-elevated/40"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="workflowActiveIndicator"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-y-0 start-0 w-1 bg-primary"
                    />
                  )}

                  <span
                    className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      active
                        ? "bg-primary text-white"
                        : "bg-obsidian-elevated border border-obsidian-outline text-obsidian-muted"
                    }`}
                  >
                    <StageIcon size={18} strokeWidth={1.6} />
                  </span>

                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-headline font-semibold text-title-md transition-colors duration-200 ${
                          active ? "text-on-obsidian" : "text-obsidian-muted"
                        }`}
                      >
                        {isAr ? stage.titleAr : stage.titleEn}
                      </h3>
                      <span className="inline-flex items-center gap-1 font-label text-[11px] text-obsidian-muted shrink-0">
                        <Clock size={12} strokeWidth={1.6} />
                        <span>{isAr ? stage.durationAr : stage.durationEn}</span>
                      </span>
                    </div>

                    <p
                      className={`font-body text-body-sm leading-relaxed transition-colors duration-200 ${
                        active ? "text-on-obsidian/80" : "text-obsidian-muted/65 line-clamp-1"
                      }`}
                    >
                      {isAr ? stage.descAr : stage.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Stage Bay Visual */}
          <div className="lg:col-span-7">
            {/* Mobile Clean Split Card (Photo on top, text cleanly below) */}
            <div className="lg:hidden rounded-2xl overflow-hidden border border-obsidian-outline bg-obsidian-elevated flex flex-col">
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={current.image}
                  alt={isAr ? current.titleAr : current.titleEn}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col gap-2.5">
                <span className="font-label text-[11px] text-ember uppercase tracking-wider">
                  {isAr ? current.specAr : current.specEn}
                </span>
                <h3 className="font-headline font-bold text-title-lg text-white">
                  {isAr ? current.titleAr : current.titleEn}
                </h3>
                <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                  {isAr ? current.descAr : current.descEn}
                </p>
              </div>
            </div>

            {/* Desktop Full-Bleed Animated Bay Preview */}
            <div className="hidden lg:flex relative h-full min-h-[460px] rounded-2xl overflow-hidden border border-obsidian-outline bg-obsidian-elevated flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={isAr ? current.titleAr : current.titleEn}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-meta`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 p-6 sm:p-8 flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian/80 backdrop-blur-md border border-on-obsidian/15 font-label text-[11px] text-gold-soft">
                      <Camera size={13} strokeWidth={1.6} />
                      <span>
                        {isAr ? "تحديث مصور عبر واتساب" : "WhatsApp Progress Photo Stage"}
                      </span>
                    </span>
                    <span className="font-label text-[11px] text-on-obsidian/75">
                      {isAr ? current.specAr : current.specEn}
                    </span>
                  </div>

                  <h3 className="font-headline font-bold text-headline-md text-white">
                    {isAr ? current.titleAr : current.titleEn}
                  </h3>

                  <p className="font-body text-body-md text-on-obsidian/85 max-w-xl">
                    {isAr ? current.descAr : current.descEn}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

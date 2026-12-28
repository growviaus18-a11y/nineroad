import React from "react";
import { Link } from "react-router-dom";
import Header, { prefetchRoute } from "../components/Header";
import ClosingCta from "../components/ClosingCta";
import Icon from "../components/Icon";
import KineticLabel from "../components/KineticLabel";
import CountUpStat, { useInViewOnce } from "../components/CountUpStat";
import WorkflowRibbon from "../components/WorkflowRibbon";
import RealResultsSection from "../components/RealResultsSection";
import PricingSection from "../components/PricingSection";
import ReviewDeckSection from "../components/ReviewDeckSection";
import { useStudio } from "../context/StudioContext";
import {
  CERTIFIED_BRANDS,
  FILM_LAYERS,
  HOME_STATS,
  SERVICES,
} from "../data/studioData";

export default function HomePage({ introDone = true }) {
  const { isAr, studioStatus } = useStudio();
  const [whyRef, whyInView] = useInViewOnce(0.18);

  const coreServices = SERVICES.slice(0, 4);

  return (
    <>
      {/* FULL-SCREEN SUPER HERO + SHARED FLOATING NAVIGATION */}
      <section className="hero-ember-stage text-on-obsidian relative overflow-x-clip overflow-y-visible min-h-[84svh] md:min-h-[calc(100svh-54px)] flex flex-col justify-between">
        <Header />

        {/* Super Hero Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-page-margin pt-4 pb-10 md:pt-10 md:pb-24 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Bold Display Headline, Short Direct Copy, Kinetic CTAs */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-6 lg:py-4">
              <h1 className="font-display font-extrabold text-[44px] sm:text-[62px] lg:text-[74px] xl:text-[82px] leading-[0.98] tracking-[-0.035em] text-on-obsidian text-balance">
                {isAr ? (
                  <>
                    <span className="text-ember">حافظ على اللمعة.</span>
                    <br />
                    <span>واترك الرمل علينا.</span>
                  </>
                ) : (
                  <>
                    <span className="text-ember">Keep the gloss.</span>
                    <br />
                    <span>Beat the desert.</span>
                  </>
                )}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-on-obsidian/85 max-w-md text-pretty leading-relaxed">
                {isAr
                  ? "أفلام حماية PPF، نانو سيراميك 9H، وتظليل عازل للحرارة في الكلابية، الأحساء."
                  : "Self-healing PPF, 9H ceramic coating, and heat-blocking tint in Al-Kilabiyah, Al-Ahsa."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  onMouseEnter={() => prefetchRoute("/contact")}
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-primary text-on-primary font-body font-bold text-label-lg shadow-lg shadow-primary/25 hover:bg-gold hover:text-obsidian transition-colors duration-300"
                >
                  <KineticLabel
                    text={isAr ? "احجز موعدك الآن" : "Book Your Detail"}
                    hoverText={isAr ? "اختر موعدك" : "Check Availability"}
                  />
                  <Icon
                    name="arrow_forward"
                    size={18}
                    flipRtl
                    className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </Link>
                <Link
                  to="/packages"
                  onMouseEnter={() => prefetchRoute("/packages")}
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-on-obsidian/25 bg-obsidian/50 backdrop-blur-md text-on-obsidian font-body font-semibold text-label-lg hover:bg-surface hover:text-on-surface hover:border-surface transition-colors duration-300"
                >
                  <KineticLabel
                    text={isAr ? "شاهد الباقات والأسعار" : "View Packages"}
                    hoverText={isAr ? "قارن الأسعار" : "Compare Pricing"}
                  />
                  <Icon
                    name="arrow_forward"
                    size={18}
                    flipRtl
                    className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </div>
            </div>

            {/* Right Column: Translucent Glass Studio Hours Card + Mobile Car Intro */}
            <div className="lg:col-span-6 flex flex-col justify-between lg:min-h-[460px]">
              <Link
                to="/contact"
                onMouseEnter={() => prefetchRoute("/contact")}
                className="group hidden sm:inline-flex self-end items-center gap-4 px-5 py-3.5 rounded-xl bg-obsidian/55 backdrop-blur-md border border-on-obsidian/15 hover:border-gold/60 hover:bg-obsidian/75 transition-all duration-300"
              >
                <span className="w-10 h-10 rounded-lg bg-primary group-hover:bg-gold text-on-primary group-hover:text-obsidian inline-flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Icon name="calendar_today" size={20} />
                </span>
                <div className="flex flex-col pe-2">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-obsidian/90">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        studioStatus.open ? "bg-success" : "bg-ember"
                      }`}
                    />
                    <span>{isAr ? "ساعات المركز · الأحساء" : "Studio Hours · Al-Ahsa"}</span>
                  </span>
                  <span className="font-title font-bold text-title-md text-on-obsidian">
                    {isAr ? "السبت–الخميس · 9–12 و 3–10" : "Sat–Thu · 9–12 & 3–10 PM"}
                  </span>
                  <span className="font-body text-body-sm text-on-obsidian/85 group-hover:text-gold-soft transition-colors">
                    {isAr ? "الكلابية · فحص مجاني للطلاء" : "Al-Kilabiyah · Free paint check"}
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-surface group-hover:bg-gold text-on-surface inline-flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Icon name="north_east" size={16} flipRtl />
                </span>
              </Link>

              {/* Mobile Car Cutout (bigger & cropped off-side like desktop) */}
              <div className="lg:hidden relative w-[135%] ms-[4%] sm:w-[115%] sm:ms-[10%] mt-6 -mb-10">
                <div className={`relative ${introDone ? "car-drive-in" : "opacity-0 translate-x-[340px]"}`}>
                  <div className="car-floor-shadow-soft absolute -bottom-3 inset-x-4 h-9 rounded-full pointer-events-none" />
                  <div className="car-floor-shadow-tight absolute -bottom-1 inset-x-8 h-5 rounded-full pointer-events-none" />
                  <span
                    aria-hidden="true"
                    className="tire-smoke-plume w-44 h-16 bottom-1 left-[52%]"
                  />
                  <img
                    src="/images/hero-pagani.webp"
                    alt={
                      isAr
                        ? "سيارة باجاني محمية بأفلام PPF والنانو سيراميك في AD CARS"
                        : "Pagani Huayra hypercar protected with AD CARS PPF and 9H ceramic coating"
                    }
                    width={1127}
                    height={442}
                    fetchPriority="high"
                    decoding="sync"
                    className="relative z-10 w-full h-auto object-contain hero-car-shadow select-none rtl-flip"
                  />
                  <img
                    src="/images/hero-pagani-drl.webp"
                    alt=""
                    aria-hidden="true"
                    width={1127}
                    height={442}
                    fetchPriority="high"
                    decoding="sync"
                    className="drl-real-layer pointer-events-none absolute inset-0 z-20 w-full h-full object-contain select-none rtl-flip"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Cropped Car Cutout Portrait anchored bottom-right with 3D tire overhang into white section */}
        <div className="hidden lg:block absolute -bottom-6 -end-[14%] xl:-end-[12%] w-[72%] xl:w-[68%] max-w-[1040px] z-30 pointer-events-none">
          <div className={`relative ${introDone ? "car-drive-in" : "opacity-0 translate-x-[340px]"}`}>
            <div className="car-floor-shadow-soft absolute -bottom-5 left-[2%] right-0 h-12 rounded-full" />
            <div className="car-floor-shadow-tight absolute -bottom-2.5 left-[6%] right-[4%] h-7 rounded-full" />

            <span
              aria-hidden="true"
              className="tire-smoke-plume z-10 w-56 h-20 bottom-1 left-[58%]"
            />
            <span
              aria-hidden="true"
              className="tire-smoke-plume tire-smoke-plume--delayed z-10 w-44 h-16 bottom-2 left-[64%]"
            />

            <img
              src="/images/hero-pagani.webp"
              alt={
                isAr
                  ? "سيارة باجاني محمية بأفلام PPF والنانو سيراميك في AD CARS"
                  : "Pagani Huayra hypercar protected with AD CARS PPF and 9H ceramic coating"
              }
              width={1127}
              height={442}
              fetchPriority="high"
              decoding="sync"
              className="relative z-10 w-full h-auto object-contain hero-car-shadow select-none rtl-flip"
            />

            <img
              src="/images/hero-pagani-drl.webp"
              alt=""
              aria-hidden="true"
              width={1127}
              height={442}
              fetchPriority="high"
              decoding="sync"
              className="drl-real-layer pointer-events-none absolute inset-0 z-20 w-full h-full object-contain select-none rtl-flip"
            />
          </div>
        </div>
      </section>

      {/* 01 / WHY AD CARS */}
      <section ref={whyRef} className="bg-surface pt-16 pb-14 md:pt-32 lg:pt-40 md:pb-24 lg:pb-32 cv-auto">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10 md:gap-14 lg:gap-16">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-700 ease-out ${
              whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                {isAr ? "01 / لماذا AD CARS" : "01 / WHY AD CARS"}
              </span>
              <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-surface text-balance tracking-[-0.03em]">
                {isAr
                  ? "نهتم بأدق التفاصيل التي تلاحظها بعينك."
                  : "We care about the details you actually notice."}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4 lg:pt-6">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {isAr
                  ? "نفحص كل قطعة بالمقياس الرقمي قبل البدء، ونلمع تحت إضاءة دقيقة، ثم نغلف سيارتك داخل غرف معزولة عن الغبار في الكلابية دون استعجال."
                  : "Every panel is measured with an ultrasonic gauge, polished under bright inspection lights, and sealed inside our filtered Al-Kilabiyah bay. No shortcuts, and no rushing your car out the door."}
              </p>
              <Link
                to="/about"
                onMouseEnter={() => prefetchRoute("/about")}
                className="group inline-flex items-center gap-2 font-body font-bold text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change self-start"
              >
                <KineticLabel
                  text={isAr ? "تعرّف على المركز" : "Meet the studio"}
                  hoverText={isAr ? "قصتنا في الأحساء" : "Our Al-Ahsa story"}
                />
                <Icon
                  name="arrow_forward"
                  size={18}
                  flipRtl
                  className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* 4 Key Metrics with scroll-triggered count-up & staggered reveal */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-outline-variant">
            {HOME_STATS.map((stat, idx) => {
              const inner = (
                <>
                  <CountUpStat
                    target={stat.value}
                    suffix={stat.suffix}
                    active={whyInView}
                    delayMs={idx * 90}
                  />
                  <p className="font-body text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors duration-200">
                    {isAr ? stat.descAr : stat.descEn}
                  </p>
                </>
              );

              const animClasses = `group flex flex-col gap-1.5 transition-all duration-700 ease-out hover:-translate-y-1 ${
                whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`;

              return stat.href ? (
                <a
                  key={stat.value}
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={animClasses}
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={stat.value}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className={animClasses}
                >
                  {inner}
                </div>
              );
            })}
          </div>

          {/* Certified Brands Strip (hidden on small mobile to keep scroll concise) */}
          <div
            className={`hidden md:flex rounded-lg bg-surface-container border border-outline-variant/60 px-6 py-4 flex-wrap items-center justify-between gap-4 transition-all duration-700 ease-out delay-300 ${
              whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {isAr ? "معتمدون في تركيب منتجات" : "CERTIFIED INSTALLER FOR"}
            </span>
            <div className="flex flex-wrap items-center gap-8 font-label font-semibold text-label-md text-on-surface">
              {CERTIFIED_BRANDS.map((brand) => (
                <span key={brand} className="hover:text-primary transition-colors duration-200 cursor-default">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR CRAFT / STAGGERED FULL-BLEED CARDS (Horizontal Swipe Carousel on Mobile) */}
      <section className="bg-surface-container py-14 md:py-24 lg:py-28 cv-auto">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-8 md:gap-12">
          <div className="flex flex-col items-center text-center gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-outline-variant font-label text-[12px] text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span>{isAr ? "ماذا نقدم" : "Our Craft"}</span>
            </span>
            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-surface text-balance tracking-[-0.03em] leading-[1.08]">
              {isAr ? (
                <>
                  <span>أربع تخصصات تحفظ سيارتك</span>
                  <br />
                  <span className="text-ember">بحالة الوكالة</span>
                </>
              ) : (
                <>
                  <span>Four ways to keep it</span>
                  <br />
                  <span className="text-ember">showroom-new</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-page-margin px-page-margin md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 items-start">
            {coreServices.map((svc, idx) => (
              <Link
                key={svc.id}
                to="/services"
                onMouseEnter={() => prefetchRoute("/services")}
                className={`snap-center shrink-0 w-[78vw] sm:w-[320px] md:w-auto group relative rounded-2xl bg-obsidian text-on-obsidian border border-obsidian-outline/40 overflow-hidden h-[320px] md:h-[410px] p-6 flex flex-col justify-between shadow-lg hover:border-gold hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
                  idx % 2 === 1 ? "lg:mt-12" : ""
                }`}
              >
                <img
                  src={svc.image}
                  alt={isAr ? svc.titleAr : svc.titleEn}
                  width={900}
                  height={560}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover brightness-105 group-hover:scale-105 group-hover:brightness-115 transition-all duration-500 ${
                    svc.id === "tint" ? "object-[58%_45%]" : "object-center"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/85 transition-colors duration-300"
                />

                <span className="relative z-10 self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian/75 backdrop-blur-md border border-on-obsidian/15 group-hover:bg-primary group-hover:border-primary group-hover:text-white font-label text-[11px] text-on-obsidian transition-colors duration-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-ember group-hover:bg-white transition-colors duration-300" />
                  <span>{isAr ? svc.codeAr : svc.code}</span>
                </span>

                <div className="relative z-10 flex flex-col gap-2">
                  <h3 className="font-headline font-bold text-title-lg text-white group-hover:text-gold-soft transition-colors duration-300">
                    {isAr ? svc.titleAr : svc.titleEn}
                  </h3>
                  <p className="font-body text-body-sm text-white/85 leading-snug">
                    {isAr ? svc.summaryAr : svc.summaryEn}
                  </p>
                  <div className="pt-1 inline-flex items-center gap-1.5 font-label text-label-sm text-gold-soft opacity-80 group-hover:opacity-100 group-hover:text-ember transition-all duration-300">
                    <KineticLabel
                      text={isAr ? "تفاصيل الخدمة" : "Inspect details"}
                      hoverText={isAr ? "افتح المواصفات" : "Explore specs"}
                    />
                    <Icon
                      name="arrow_forward"
                      size={15}
                      flipRtl
                      className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <Link
              to="/services"
              onMouseEnter={() => prefetchRoute("/services")}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-obsidian text-on-obsidian font-body font-bold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-300 shadow-md"
            >
              <KineticLabel
                text={isAr ? "استعرض جميع الخدمات" : "Explore All Services"}
                hoverText={isAr ? "شاهد 7 خدمات" : "See All 7 Services"}
              />
              <Icon
                name="arrow_forward"
                size={18}
                flipRtl
                className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 / INSIDE THE FILM — Bright Silver Hydrophobic Beading Photo + 5 Layers */}
      <section className="bg-surface py-14 md:py-24 lg:py-28 cv-auto">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-outline-variant bg-surface-container shadow-md">
              <img
                src="/images/film-beading.webp"
                alt={
                  isAr
                    ? "تقطير المياه بزاوية 110 درجة على طلاء فضي محمي بالنانو سيراميك"
                    : "Crystal-clear hydrophobic water droplets beading on silver car hood seam"
                }
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-56 sm:h-[380px] lg:h-[480px] object-cover"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-obsidian/90 backdrop-blur-md border border-on-obsidian/15 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                <span className="font-label text-[11px] uppercase tracking-wider text-on-obsidian">
                  {isAr ? "طارد للماء · زاوية تماس 110°" : "HYDROPHOBIC · 110° WATER CONTACT ANGLE"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-outline-variant font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span>{isAr ? "03 / داخل طبقة الحماية" : "03 / INSIDE THE FILM"}</span>
            </span>

            <h2 className="font-headline font-bold text-headline-lg-mobile md:text-display-lg text-on-surface text-balance tracking-[-0.03em] leading-[1.08]">
              {isAr
                ? "خمس طبقات بين طلاء سيارتك وطرقات المملكة."
                : "Five layers between your paint and the road."}
            </h2>

            <div className="flex flex-col divide-y divide-outline-variant border-t border-b border-outline-variant">
              {FILM_LAYERS.map((layer) => (
                <div key={layer.code} className="py-3 md:py-4 grid grid-cols-12 items-center gap-2 md:gap-3">
                  <span className="col-span-2 sm:col-span-1 font-label font-semibold text-label-sm text-ember">
                    {layer.code}
                  </span>
                  <span className="col-span-7 sm:col-span-4 font-title font-bold text-title-md text-on-surface">
                    {isAr ? layer.nameAr : layer.nameEn}
                  </span>
                  <span className="hidden sm:block sm:col-span-5 font-body text-body-sm text-on-surface-variant">
                    {isAr ? layer.descAr : layer.descEn}
                  </span>
                  <span className="col-span-3 sm:col-span-2 text-end font-label font-semibold text-label-sm text-on-surface-variant tabular-nums">
                    {layer.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / CREATIVE WINDING S-CURVE STUDIO WORKFLOW */}
      <WorkflowRibbon />

      {/* REAL RESULTS — Filterable 6-Card Interactive Before/After Grid */}
      <RealResultsSection />

      {/* PREMIUM FRAMED PRICING SECTION */}
      <PricingSection />

      {/* INTERACTIVE STACKED REVIEW DECK */}
      <ReviewDeckSection />

      <ClosingCta />
    </>
  );
}

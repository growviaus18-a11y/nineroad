import React from "react";
import { ArrowUpRight, BadgeCheck, ShieldCheck, Users, Wind } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { useStudio } from "../context/StudioContext";
import { REVIEWS, STUDIO_BUSINESS } from "../data/studioData";

export default function AboutPage() {
  const { isAr } = useStudio();
  const topReviews = REVIEWS.slice(0, 3);

  return (
    <>
      <SubpageHero
        bgImage="/images/subpages/about-hero.webp"
        breadcrumbEn="HOME / ABOUT"
        breadcrumbAr="الرئيسية / من نحن"
        titleEn="Real protection."
        titleAr="حماية حقيقية."
        accentEn="Done in Al-Ahsa."
        accentAr="في قلب الأحساء."
        subtitleEn="In Al-Kilabiyah, Abu Ali and our crew measure every panel, polish under bright inspection lights, and seal your paint inside a dust-free bay."
        subtitleAr="في مركز الكلابية، نفحص سماكة الطلاء، نلمّع تحت إضاءة دقيقة، ونركب الحماية داخل غرف معزولة عن الغبار."
        stats={[
          { labelEn: "LOCATION", labelAr: "الموقع", valueEn: "Al-Kilabiyah, Al-Ahsa", valueAr: "الكلابية، الأحساء" },
          { labelEn: "LEADERSHIP", labelAr: "الإشراف", valueEn: "Founder-Led · Abu Ali", valueAr: "إشراف مباشر · بو علي" },
          { labelEn: "ENVIRONMENT", labelAr: "البيئة", valueEn: "Dust-Filtered Bays", valueAr: "غرف معزولة عن الغبار" },
          {
            labelEn: "GOOGLE RATING",
            labelAr: "تقييم جوجل",
            valueEn: `${STUDIO_BUSINESS.rating} / 5 (${STUDIO_BUSINESS.reviewCount} Reviews)`,
            valueAr: `${STUDIO_BUSINESS.rating} / 5 (${STUDIO_BUSINESS.reviewCount} مراجعة)`,
          },
        ]}
      />

      {/* 01 / WHAT MAKES US DIFFERENT (5-card mosaic from uploaded design) */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.02em]">
              {isAr ? "ما الذي يميزنا." : "What Makes Us Different."}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {isAr
                ? "فريقنا من المختصين في التصحيح وأفلام الحماية يطبقون معايير دقيقة على كل سيارة."
                : "Our founders, correction specialists, and film installers bring hands-on discipline to every vehicle."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
            {/* Card 1: Light Info */}
            <div className="rounded-3xl border border-outline-variant bg-surface p-6 flex flex-col justify-between gap-8">
              <span className="w-11 h-11 rounded-2xl bg-ember/10 text-primary inline-flex items-center justify-center">
                <Users size={20} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline font-semibold text-title-lg text-on-surface">
                  {isAr ? "إشراف مباشر" : "Founder-Led Crew"}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {isAr
                    ? "فحص شخصي لكل سيارة عند الاستلام والتسليم لضمان أعلى جودة."
                    : "Abu Ali personally inspects every intake and signs off on every handover."}
                </p>
              </div>
            </div>

            {/* Card 2: Studio Tech Photo */}
            <div className="rounded-3xl overflow-hidden border border-outline-variant bg-obsidian min-h-[260px]">
              <img
                src="/images/subpages/about-tech.webp"
                alt={isAr ? "فحص طلاء السيارة تحت الإضاءة" : "Technician inspecting black clearcoat under studio LED"}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card 3: Featured Center Tall Photo */}
            <div className="relative rounded-3xl overflow-hidden bg-obsidian text-on-obsidian min-h-[300px] md:min-h-[340px] flex flex-col justify-between p-6">
              <img
                src="/images/subpages/about-team.webp"
                alt={isAr ? "فريق AD CARS داخل الاستوديو" : "AD CARS specialists inside the Al-Kilabiyah bay"}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/65" />
              <div className="relative z-10 font-headline font-medium text-title-lg leading-snug">
                {isAr ? "دقة في العمل. حماية تدوم." : "Shaped with Precision. Built to Protect."}
              </div>
              <div className="relative z-10 flex items-end justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-display font-semibold text-title-lg tabular-nums">
                    {STUDIO_BUSINESS.rating}★
                  </span>
                  <span className="font-body text-[12px] text-obsidian-muted">
                    {isAr ? `${STUDIO_BUSINESS.reviewCount} مراجعة جوجل` : `${STUDIO_BUSINESS.reviewCount} Google reviews`}
                  </span>
                </div>
                <a
                  href={STUDIO_BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open AD CARS on Google Maps"
                  className="w-10 h-10 rounded-full bg-ember text-on-obsidian inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            {/* Card 4: Ember Highlight Card */}
            <div className="rounded-3xl bg-ember text-on-obsidian p-6 flex flex-col justify-between gap-8">
              <span className="w-11 h-11 rounded-2xl bg-obsidian text-on-obsidian inline-flex items-center justify-center">
                <Wind size={20} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline font-semibold text-title-lg text-on-obsidian">
                  {isAr ? "غرف معزولة" : "Dust-Free Bays"}
                </h3>
                <p className="font-body text-body-sm text-obsidian/85">
                  {isAr
                    ? "غرف محكمة بضغط إيجابي تمنع دخول الغبار أثناء التركيب والتثبيت."
                    : "Sealed positive-pressure cleanrooms keep desert dust out of every cure."}
                </p>
              </div>
            </div>

            {/* Card 5: Light Info */}
            <div className="rounded-3xl border border-outline-variant bg-surface p-6 flex flex-col justify-between gap-8">
              <span className="w-11 h-11 rounded-2xl bg-ember/10 text-primary inline-flex items-center justify-center">
                <ShieldCheck size={20} />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline font-semibold text-title-lg text-on-surface">
                  {isAr ? "فحص رقمي دقيق" : "Ultrasonic Logs"}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {isAr
                    ? "قياس سماكة الطلاء في كل جزء قبل بدء التلميع أو التركيب."
                    : "Every panel is gauge-measured before a polisher ever touches clearcoat."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / STUDIO STORY PANEL */}
      <section className="bg-surface pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="rounded-3xl bg-surface-container border border-outline-variant p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface leading-[1.08] tracking-[-0.02em]">
                {isAr
                  ? "استوديو الكلابية لمن يقرأ تفاصيل الانعكاس."
                  : "Al-Kilabiyah’s studio for owners who read reflections."}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant border-l-2 border-ember pl-4">
                {isAr
                  ? "أسسنا مركز AD CARS ليكون بديلاً للعمل المتسرع — كل سيارة تحصل على وقتها الكامل في الفحص والتلميع والحماية."
                  : "We built AD CARS to replace rushed wash-and-wax shops with measured, unhurried craft backed by honest warranties."}
              </p>
              <div className="flex flex-col gap-1">
                <span className="font-display font-medium text-display-lg text-on-surface tabular-nums">
                  {STUDIO_BUSINESS.rating}
                  <span className="text-ember">★</span>
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {isAr
                    ? `تقييم حقيقي من ${STUDIO_BUSINESS.reviewCount} مراجعة على خرائط جوجل`
                    : `Verified Google rating from ${STUDIO_BUSINESS.reviewCount} reviews`}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 relative rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[380px] bg-obsidian">
                <img
                  src="/images/subpages/about-tech.webp"
                  alt={isAr ? "تلميع وفحص بدقة" : "Scangrip LED paint inspection"}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-2xl bg-surface text-on-surface px-4 py-3 shadow-lg flex items-center gap-3">
                  <span className="font-display font-semibold text-title-lg tabular-nums">
                    {STUDIO_BUSINESS.rating}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-ember text-xs tracking-tight leading-none">★★★★★</span>
                    <span className="font-body text-[11px] text-on-surface-variant mt-0.5">
                      {isAr
                        ? `بناءً على ${STUDIO_BUSINESS.reviewCount} مراجعة`
                        : `Based on ${STUDIO_BUSINESS.reviewCount} reviews`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-5 grid grid-rows-2 gap-4">
                <div className="rounded-2xl overflow-hidden bg-obsidian min-h-[170px]">
                  <img
                    src="/images/before-after-911.webp"
                    alt={isAr ? "لمعة تصحيح الطلاء" : "Mirror gloss reflection on corrected Porsche hood"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden bg-obsidian min-h-[170px]">
                  <img
                    src="/images/subpages/about-team.webp"
                    alt={isAr ? "فريق العمل" : "Studio team inspecting build"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / EMBER CLIENT REVIEWS BAND */}
      <section className="bg-ember text-on-obsidian py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-obsidian tracking-[-0.02em]">
              {isAr ? "ماذا يقول عملاؤنا" : "What Our Clients Say"}
            </h2>
            <p className="font-body text-body-md text-obsidian/80">
              {isAr
                ? "آراء حقيقية وموثقة من عملاء AD CARS في الأحساء والمنطقة الشرقية."
                : "Verified Google Maps feedback from drivers across Al-Ahsa and the Eastern Province."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {topReviews.map((review, idx) => (
              <article
                key={idx}
                className="rounded-2xl bg-surface text-on-surface p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div className="flex flex-col gap-3">
                  <span className="text-ember text-sm tracking-tight" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <p className="font-body text-body-md text-on-surface leading-relaxed">
                    “{isAr ? review.quoteAr : review.quoteEn}”
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-outline-variant">
                  <span className="w-8 h-8 rounded-full bg-obsidian text-on-obsidian inline-flex items-center justify-center font-label text-xs uppercase">
                    {(review.author || "A").charAt(0)}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body font-semibold text-label-lg text-on-surface">
                      {review.author}
                    </span>
                    <span className="inline-flex items-center gap-1 font-body text-[11px] text-on-surface-variant">
                      <BadgeCheck size={12} className="text-primary" />
                      {isAr ? "مراجعة جوجل موثقة" : "Verified Google review"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

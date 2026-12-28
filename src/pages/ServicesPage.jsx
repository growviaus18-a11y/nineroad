import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Camera, ChevronDown, FileCheck2, ShieldCheck, Wind } from "lucide-react";
import SubpageHero from "../components/SubpageHero";
import { useStudio } from "../context/StudioContext";

const SERVICE_CARDS = [
  {
    id: "ppf",
    num: "01 / PPF",
    titleEn: "Paint Protection Film",
    titleAr: "أفلام حماية الطلاء (PPF)",
    descEn: "8.5-mil self-healing urethane film with wrapped edges that stops rock chips, sand abrasion, and stains.",
    descAr: "أفلام يوريثان ذاتية الإصلاح بسماكة 8.5 ميل مع طي الحواف للحماية من الحصى والخدوش.",
    image: "/images/service-ppf.webp",
  },
  {
    id: "ceramic",
    num: "02 / CERAMIC",
    titleEn: "Ceramic Coating",
    titleAr: "طلاء النانو سيراميك",
    descEn: "9H SiO2 nano coating for liquid-mirror gloss, effortless washing, and intense UV defence.",
    descAr: "طبقة نانو سيراميك 9H تمنح لمعاناً عميقاً وطرداً للماء وحماية من أشعة الشمس.",
    image: "/images/film-beading.webp",
  },
  {
    id: "tint",
    num: "03 / TINT",
    titleEn: "Window Tint",
    titleAr: "تظليل عازل حراري",
    descEn: "Saudi-compliant ceramic window film that rejects desert heat and glare without darkening night clarity.",
    descAr: "تظليل نانو سيراميك مطابق للأنظمة بدرجات 01 و 02 يعزل الحرارة ويحفظ وضوح الرؤية.",
    image: "/images/service-tint.webp",
  },
  {
    id: "correction",
    num: "04 / CORRECTION",
    titleEn: "Paint Correction",
    titleAr: "تصحيح وتلميع الطلاء",
    descEn: "Multi-stage machine polishing to erase swirls, water spots, and micro-marring before sealing.",
    descAr: "تلميع احترافي متعدد المراحل لإزالة الدوائر والخدوش السطحية قبل التغليف أو النانو.",
    image: "/images/service-correction.webp",
  },
  {
    id: "interior",
    num: "05 / INTERIOR",
    titleEn: "Interior Protection",
    titleAr: "حماية المقصورة الداخلية",
    descEn: "Matte leather, Alcantara, and carbon trim coatings that repel coffee spills, dye transfer, and UV fade.",
    descAr: "حماية متخصصة للجلد والألكانتارا والديكورات ضد البقع وتغير اللون وأشعة الشمس.",
    image: "/images/subpages/service-interior.webp",
  },
  {
    id: "wheels",
    num: "06 / WHEELS",
    titleEn: "Wheel & Caliper Coating",
    titleAr: "حماية الجنوط والكليبرات",
    descEn: "High-temp ceramic barrier for forged wheels and brake calipers that stops brake dust baking.",
    descAr: "طلاء سيراميك مقاوم للحرارة العالية يمنع التصاق غبار الفرامل ويسهل التنظيف.",
    image: "/images/subpages/service-wheels.webp",
  },
];

const STANDARDS = [
  {
    icon: ShieldCheck,
    titleEn: "Certified installers",
    titleAr: "فنيون معتمدون",
    descEn: "Factory-trained on every film and ceramic coating we install.",
    descAr: "تدريب معتمد على كل فيلم حماية وطبقة نانو سيراميك نطبقها.",
  },
  {
    icon: Wind,
    titleEn: "Dust-controlled bays",
    titleAr: "غرف معزولة عن الغبار",
    descEn: "Filtered climate-controlled air keeps desert dust out from under your film.",
    descAr: "بيئة معزولة ومفلترة تمنع تسرب الغبار أثناء التركيب والتثبيت.",
  },
  {
    icon: FileCheck2,
    titleEn: "Written warranties",
    titleAr: "ضمانات مكتوبة",
    descEn: "Registered with the manufacturer and transferable on resale.",
    descAr: "ضمان رسمي مسجل لدى المصنع وقابل للنقل عند بيع السيارة.",
  },
  {
    icon: Camera,
    titleEn: "Photo updates",
    titleAr: "توثيق مستمر بالصور",
    descEn: "Follow every stage of your vehicle’s transformation on WhatsApp.",
    descAr: "تابع كل مرحلة من مراحل العمل على سيارتك عبر واتساب.",
  },
];

const FAQS = [
  {
    qEn: "How long does ceramic coating really last?",
    qAr: "كم يدوم طلاء النانو سيراميك فعلياً؟",
    aEn: "Our coatings are rated for 2, 5, or 7 years depending on the package. With a pH-neutral wash every two weeks and a yearly check-up, most cars hit the full term with gloss to spare.",
    aAr: "تتوفر باقاتنا بضمان 2 أو 5 أو 7 سنوات. مع الغسيل المتعادل الحموضة وصيانة سنوية، تحافظ السيارة على لمعانها طوال المدة.",
  },
  {
    qEn: "Can paint protection film be removed later?",
    qAr: "هل يمكن إزالة أفلام الحماية مستقبلاً؟",
    aEn: "Yes. Our optically clear adhesive lifts cleanly with controlled steam without harming factory clear coat.",
    aAr: "نعم، اللاصق الآمن يُفك بالبخار المتحكم به دون ترك أي أثر أو ضرر على طلاء الوكالة.",
  },
  {
    qEn: "Which ceramic window tint shades are compliant?",
    qAr: "ما هي درجات التظليل المطابقة للنظام السعودي؟",
    aEn: "We install Saudi-compliant 01 and 02 ceramic shades with up to 60% heat rejection and 99% UV defense.",
    aAr: "نوفر درجات 01 و 02 المطابقة للأنظمة المرورية بعزل حراري يصل إلى 60% وحماية 99% من الأشعة فوق البنفسجية.",
  },
  {
    qEn: "How should I wash a coated or filmed car?",
    qAr: "كيف أغسل سيارتي بعد النانو أو الحماية؟",
    aEn: "Use a pH-neutral foam shampoo, two-bucket hand wash, and soft microfiber drying towels. Avoid automatic brush tunnels.",
    aAr: "استخدم شامبو متعادل الحموضة وغسيل يدوي ومناشف مايكروفايبر ناعمة وتجنب مغاسل الفرش الآلية.",
  },
];

export default function ServicesPage() {
  const { isAr, setSelectedBuild } = useStudio();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const handleBookService = (card) => {
    setSelectedBuild({
      packageChoice: "custom",
      vehicleClass: "sedan",
      services: [card.id],
      source: isAr ? card.titleAr : card.titleEn,
    });
    navigate("/contact");
  };

  return (
    <>
      <SubpageHero
        bgImage="/images/subpages/services-hero.webp"
        breadcrumbEn="HOME / SERVICES"
        breadcrumbAr="الرئيسية / الخدمات"
        titleEn="PPF, Ceramic"
        titleAr="حماية، نانو"
        accentEn="& Window Tint."
        accentAr="وتظليل حراري."
        subtitleEn="Everything your car needs against RIYADH heat, sand, and stone chips — installed in-house with real warranties."
        subtitleAr="كل ما تحتاجه سيارتك لمواجهة حرارة الرياض والرمال والحصى — بأيدي فنيين معتمدين وضمان حقيقي."
        stats={[
          { labelEn: "FILM SPEC", labelAr: "الحماية", valueEn: "8.5-Mil Self-Healing PPF", valueAr: "حماية ذاتية الإصلاح 8.5 ميل" },
          { labelEn: "COATING", labelAr: "النانو", valueEn: "9H SiO2 Ceramic", valueAr: "نانو سيراميك 9H" },
          { labelEn: "WINDOW FILM", labelAr: "التظليل", valueEn: "99% UV & IR Rejection", valueAr: "عزل 99% للأشعة الضارة" },
          { labelEn: "PREP STANDARD", labelAr: "الفحص", valueEn: "100% Gauge-Measured", valueAr: "فحص رقمي لكامل الأجزاء" },
        ]}
      />

      {/* 01 / 6 DARK-CARD SERVICES GRID */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                {isAr ? "01 / ماذا نقدم" : "01 / WHAT WE DO"}
              </span>
              <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface tracking-[-0.02em]">
                {isAr ? "ست خدمات، بهوس واحد بالإتقان." : "Six services, one obsession with finish."}
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant">
              {isAr
                ? "احجز خدمة منفردة أو اجمعها في باقة متكاملة. كل موعد يبدأ بفحص رقمي مجاني لسماكة الطلاء."
                : "Book a single treatment or bundle into a studio package. Every appointment begins with a complimentary ultrasonic paint inspection."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleBookService(card)}
                className="group text-start rounded-3xl overflow-hidden bg-obsidian text-on-obsidian border border-obsidian-outline flex flex-col hover:border-ember/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-full h-56 overflow-hidden">
                  <img
                    src={card.image}
                    alt={isAr ? card.titleAr : card.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="font-label text-[11px] uppercase tracking-wider text-ember">
                    {card.num}
                  </span>
                  <h3 className="font-headline font-semibold text-title-lg text-on-obsidian">
                    {isAr ? card.titleAr : card.titleEn}
                  </h3>
                  <p className="font-body text-body-sm text-obsidian-muted leading-relaxed">
                    {isAr ? card.descAr : card.descEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / THE STANDARDS OTHER SHOPS SKIP */}
      <section className="bg-surface-container py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
              {isAr ? "02 / معايير NINE ROAD" : "02 / WHY NINE ROAD"}
            </span>
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-headline-lg text-on-surface leading-[1.1] tracking-[-0.02em]">
              {isAr ? "المعايير التي يتجاهلها الآخرون." : "The standards other shops skip."}
            </h2>
            <div className="pt-2 flex flex-col gap-1">
              <div className="font-display font-medium text-display-xl text-on-surface tabular-nums leading-none">
                100<span className="text-ember">%</span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                {isAr
                  ? "من الأجزاء تُقاس بجهاز السماكة الرقمي قبل التلميع."
                  : "Of panels measured with an ultrasonic gauge before we polish."}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STANDARDS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-surface border border-outline-variant p-6 flex flex-col gap-3"
                >
                  <IconComp size={20} className="text-ember" />
                  <h3 className="font-headline font-semibold text-title-md text-on-surface">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {isAr ? item.descAr : item.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 / FAQ ACCORDION */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
              {isAr ? "03 / الأسئلة الشائعة" : "03 / FAQ"}
            </span>
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-headline-lg text-on-surface leading-[1.1] tracking-[-0.02em]">
              {isAr ? "إجابات لأهم استفساراتكم." : "Questions we hear every week."}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {isAr
                ? "لا زلت محتاراً؟ أرسل صورة سيارتك وسنوصي لك بمستوى الحماية المناسب."
                : "Still deciding? Send us a photo of your car and we’ll recommend the right level of protection."}
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-obsidian text-on-obsidian font-body font-semibold text-label-lg hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span>{isAr ? "تواصل مع المختص" : "Ask a Specialist"}</span>
                <ArrowRight size={16} className={isAr ? "rotate-180" : ""} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-outline-variant border-t border-b border-outline-variant">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-start"
                  >
                    <span className="font-headline font-semibold text-title-md text-on-surface">
                      {isAr ? faq.qAr : faq.qEn}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-on-surface-variant transition-transform duration-200 ${
                        open ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="mt-3 font-body text-body-md text-on-surface-variant leading-relaxed">
                      {isAr ? faq.aAr : faq.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

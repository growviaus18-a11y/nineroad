import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import WhatsAppIcon from "../components/WhatsAppIcon";
import SubpageHero from "../components/SubpageHero";
import { useStudio } from "../context/StudioContext";
import { STUDIO_BUSINESS } from "../data/studioData";

const SERVICE_OPTIONS = [
  "Signature Shield (PPF + Ceramic)",
  "Essential Gloss (Ceramic Coating)",
  "Full Armor (Full-Body PPF + Tint)",
  "Paint Correction & Swirl Removal",
  "Saudi-Compliant Ceramic Window Tint",
  "Free Ultrasonic Paint Inspection",
];

export default function ContactPage() {
  const { isAr, selectedBuild, setSelectedBuild } = useStudio();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState(
    selectedBuild?.source || SERVICE_OPTIONS[0]
  );
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `AD CARS Booking Request`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Vehicle: ${vehicle}`,
      `Service: ${service}`,
      message ? `Notes: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const waUrl = `https://wa.me/${STUDIO_BUSINESS.whatsappNumber}?text=${encodeURIComponent(lines)}`;
    setSubmittedUrl(waUrl);
    setSelectedBuild(null);
  };

  return (
    <>
      <SubpageHero
        bgImage="/images/subpages/contact-hero.webp"
        breadcrumbEn="HOME / CONTACT"
        breadcrumbAr="الرئيسية / تواصل معنا"
        titleEn="Book your bay."
        titleAr="احجز موعدك."
        accentEn="Free paint check."
        accentAr="فحص طلاء مجاني."
        subtitleEn="Send your car details below or call us directly. We reply fast with a clear SAR quote and open slot."
        subtitleAr="أرسل بيانات سيارتك بالأسفل أو اتصل بنا مباشرة. نرد سريعاً بالسعر وأقرب موعد متاح."
        stats={[
          { labelEn: "DIRECT LINE", labelAr: "الرقم المباشر", valueEn: STUDIO_BUSINESS.phoneDisplay, valueAr: STUDIO_BUSINESS.phoneDisplay },
          { labelEn: "LOCATION", labelAr: "الموقع", valueEn: "Al-Kilabiyah, Al-Ahsa", valueAr: "الكلابية، الأحساء" },
          { labelEn: "MORNING BAY", labelAr: "الفترة الصباحية", valueEn: "Sat–Thu · 9:00–12:00", valueAr: "السبت–الخميس · 9:00–12:00" },
          { labelEn: "EVENING BAY", labelAr: "الفترة المسائية", valueEn: "Sat–Thu · 15:00–22:00", valueAr: "السبت–الخميس · 15:00–22:00" },
        ]}
      />

      {/* 01 / CONTACT & QUOTE FORM */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
                {isAr ? "01 / تواصل معنا" : "01 / CONTACT"}
              </span>
              <h2 className="font-display font-medium text-headline-lg-mobile md:text-display-lg text-on-surface leading-[1.08] tracking-[-0.02em]">
                {isAr ? "حدثنا عن سيارتك." : "Let’s talk about your car."}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {isAr
                  ? "أخبرنا بنوع سيارتك والخدمة المطلوبة وسنرد عليك بعرض سعر واضح وأقرب موعد متاح."
                  : "Tell us what you drive and how you use it. We’ll reply with a clear SAR quote and the next open bay slot."}
              </p>
            </div>

            <div className="flex flex-col gap-6 pt-2">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                  {isAr ? "اتصل بالمركز" : "CALL THE STUDIO"}
                </span>
                <a
                  href={`tel:${STUDIO_BUSINESS.phoneRaw}`}
                  className="font-headline font-semibold text-title-lg text-on-surface hover:text-primary transition-colors tabular-nums"
                  dir="ltr"
                >
                  {STUDIO_BUSINESS.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                  {isAr ? "واتساب مباشر" : "WHATSAPP DIRECT"}
                </span>
                <a
                  href={`https://wa.me/${STUDIO_BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-headline font-semibold text-title-lg text-[#16A34A] hover:opacity-80 transition-opacity w-fit"
                >
                  <WhatsAppIcon size={20} className="text-[#25D366]" />
                  <span>{isAr ? "راسلنا الآن" : "Chat on WhatsApp"}</span>
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                  {isAr ? "موقع المركز" : "VISIT THE STUDIO"}
                </span>
                <a
                  href={STUDIO_BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-headline font-semibold text-title-lg text-on-surface hover:text-primary transition-colors"
                >
                  {isAr ? STUDIO_BUSINESS.addressAr : STUDIO_BUSINESS.addressEn}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-surface-container border border-outline-variant p-6 md:p-10">
            {submittedUrl ? (
              <div className="flex flex-col gap-5 py-6">
                <span className="w-12 h-12 rounded-full bg-success/15 text-success inline-flex items-center justify-center">
                  <CheckCircle2 size={26} />
                </span>
                <h3 className="font-headline font-semibold text-headline-md text-on-surface">
                  {isAr ? "طلبك جاهز للإرسال عبر واتساب" : "Your request is ready for WhatsApp"}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {isAr
                    ? "اضغط الزر بالأسفل لإرسال تفاصيل سيارتك مباشرة إلى فريق الاستقبال في الكلابية."
                    : "Tap below to send your vehicle profile straight to our Al-Kilabiyah studio desk on WhatsApp."}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-body font-semibold text-label-lg hover:bg-ember transition-colors"
                  >
                    <WhatsAppIcon size={18} />
                    <span>{isAr ? "إرسال عبر واتساب" : "Send via WhatsApp"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl("")}
                    className="px-6 py-3.5 rounded-full bg-surface border border-outline-variant font-body font-semibold text-label-lg text-on-surface"
                  >
                    {isAr ? "طلب آخر" : "New Request"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="font-headline font-semibold text-headline-md text-on-surface">
                  {isAr ? "اطلب عرض سعر" : "Request a quote"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {isAr ? "الاسم الكامل *" : "FULL NAME *"}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isAr ? "الاسم" : "Khalid Al-Dosari"}
                      className="rounded-full bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {isAr ? "رقم الجوال / واتساب *" : "PHONE / WHATSAPP *"}
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      dir="ltr"
                      className="rounded-full bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {isAr ? "السيارة والموديل *" : "VEHICLE *"}
                    </span>
                    <input
                      type="text"
                      required
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder={isAr ? "بورش 911 / لاندكروزر" : "2026 Porsche 911 Carrera"}
                      className="rounded-full bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {isAr ? "الخدمة المطلوبة *" : "SERVICE *"}
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="rounded-full bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {isAr ? "ملاحظاتك *" : "MESSAGE *"}
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isAr
                        ? "أخبرنا عن اليوم المفضل أو أي ملاحظات في الطلاء..."
                        : "Tell us your preferred drop-off day or any paint concerns..."
                    }
                    className="rounded-2xl bg-surface border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface focus:outline-none focus:border-primary resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-body font-semibold text-label-lg hover:bg-ember transition-colors"
                  >
                    <span>{isAr ? "إرسال الطلب" : "Send Request"}</span>
                    <ArrowRight size={17} className={isAr ? "rotate-180" : ""} />
                  </button>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {isAr ? "نرد خلال يوم عمل واحد." : "We reply within one business day."}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 02 / DROP BY THE STUDIO */}
      <section className="bg-surface-container py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
              {isAr ? "02 / تفضل بزيارتنا" : "02 / VISIT US"}
            </span>
            <h2 className="font-display font-medium text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-[-0.02em]">
              {isAr ? "زُر الاستوديو في الكلابية." : "Drop by the studio."}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {isAr
                ? `${STUDIO_BUSINESS.addressAr} · مواقف مظللة أمام المركز.`
                : `${STUDIO_BUSINESS.addressEn} · Shaded customer parking out front.`}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-surface border border-outline-variant p-5 flex flex-col gap-1">
              <span className="font-label text-[10px] uppercase tracking-wider text-primary">
                {isAr ? "السبت – الخميس (صباحاً)" : "SAT – THU (MORNING)"}
              </span>
              <span className="font-headline font-semibold text-title-lg text-on-surface tabular-nums">
                9:00 – 12:00
              </span>
            </div>
            <div className="rounded-2xl bg-surface border border-outline-variant p-5 flex flex-col gap-1">
              <span className="font-label text-[10px] uppercase tracking-wider text-primary">
                {isAr ? "السبت – الخميس (مساءً)" : "SAT – THU (EVENING)"}
              </span>
              <span className="font-headline font-semibold text-title-lg text-on-surface tabular-nums">
                15:00 – 22:00
              </span>
            </div>
            <div className="rounded-2xl bg-surface border border-outline-variant p-5 flex flex-col gap-1">
              <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant">
                {isAr ? "الجمعة" : "FRIDAY"}
              </span>
              <span className="font-headline font-semibold text-title-lg text-on-surface">
                {isAr ? "مغلق" : "Closed"}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

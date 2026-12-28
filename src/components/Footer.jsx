import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStudio } from "../context/StudioContext";
import { STUDIO_BUSINESS } from "../data/studioData";
import Icon from "./Icon";
import { prefetchRoute } from "./Header";

export default function Footer() {
  const { isAr } = useStudio();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#07080A] text-on-obsidian border-t border-obsidian-outline mt-auto relative overflow-hidden">
      {/* Starry night sky matching reference */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 8% 22%, #fff, transparent), radial-gradient(1px 1px at 19% 46%, rgba(255,255,255,0.75), transparent), radial-gradient(1.5px 1.5px at 31% 16%, #fff, transparent), radial-gradient(1px 1px at 48% 34%, rgba(255,255,255,0.8), transparent), radial-gradient(1.5px 1.5px at 64% 18%, rgba(255,230,190,0.9), transparent), radial-gradient(1px 1px at 78% 44%, #fff, transparent), radial-gradient(1.5px 1.5px at 91% 24%, #fff, transparent), radial-gradient(1px 1px at 14% 78%, rgba(255,255,255,0.65), transparent), radial-gradient(1px 1px at 42% 82%, rgba(255,255,255,0.6), transparent), radial-gradient(1px 1px at 72% 76%, rgba(255,255,255,0.75), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(65%_100%_at_50%_100%,rgba(200,60,9,0.16)_0%,rgba(7,8,10,0)_75%)] pointer-events-none"
      />

      {/* Top Navigation & Brand Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-page-margin pt-12 pb-8 md:pt-16 md:pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <Link to="/" className="inline-flex items-center self-start">
            <img
              src="/images/ad-cars-logo.webp"
              alt="AD CARS — الخيار الأفضل للعناية بالسيارات"
              width={180}
              height={120}
              loading="lazy"
              className="h-14 w-auto object-contain drop-shadow-[0_6px_16px_rgba(216,166,72,0.18)]"
            />
          </Link>

          <p className="font-body text-body-sm text-obsidian-muted max-w-xs leading-relaxed">
            {isAr
              ? "أفلام حماية الطلاء PPF، نانو سيراميك 9H، تظليل عازل حراري، وتعديل الصدمات على البارد في الكلابية، الأحساء."
              : "Certified PPF, 9H ceramic coating, thermal window tint, and paintless cold dent repair in Al-Kilabiyah, Al-Ahsa."}
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={`https://wa.me/${STUDIO_BUSINESS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-lg border border-obsidian-outline bg-obsidian/60 text-obsidian-muted hover:text-gold-soft hover:border-gold/60 inline-flex items-center justify-center transition-colors"
            >
              <Icon name="chat" size={17} />
            </a>
            <a
              href={`tel:${STUDIO_BUSINESS.phoneRaw}`}
              aria-label="Call AD CARS"
              className="w-10 h-10 rounded-lg border border-obsidian-outline bg-obsidian/60 text-obsidian-muted hover:text-gold-soft hover:border-gold/60 inline-flex items-center justify-center transition-colors"
            >
              <Icon name="call" size={17} />
            </a>
            <a
              href={STUDIO_BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="w-10 h-10 rounded-lg border border-obsidian-outline bg-obsidian/60 text-obsidian-muted hover:text-gold-soft hover:border-gold/60 inline-flex items-center justify-center transition-colors"
            >
              <Icon name="directions" size={17} />
            </a>
          </div>
        </div>

        <div className="hidden md:flex lg:col-span-2 flex-col gap-3">
          <h3 className="font-title font-semibold text-title-md text-on-obsidian">
            {isAr ? "الخدمات" : "Services"}
          </h3>
          <ul className="flex flex-col gap-2.5 font-body text-body-sm text-obsidian-muted">
            <li>
              <Link to="/services" onMouseEnter={() => prefetchRoute("/services")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "أفلام حماية الطلاء" : "Paint Protection Film"}
              </Link>
            </li>
            <li>
              <Link to="/services" onMouseEnter={() => prefetchRoute("/services")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "النانو سيراميك 9H" : "Ceramic Coating"}
              </Link>
            </li>
            <li>
              <Link to="/services" onMouseEnter={() => prefetchRoute("/services")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "تظليل العزل الحراري" : "Window Tint"}
              </Link>
            </li>
            <li>
              <Link to="/services" onMouseEnter={() => prefetchRoute("/services")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "تصحيح وتلميع الطلاء" : "Paint Correction"}
              </Link>
            </li>
            <li>
              <Link to="/services" onMouseEnter={() => prefetchRoute("/services")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "تعديل الصدمات البارد" : "Cold Dent Repair (PDR)"}
              </Link>
            </li>
          </ul>
        </div>

        <div className="hidden md:flex lg:col-span-2 flex-col gap-3">
          <h3 className="font-title font-semibold text-title-md text-on-obsidian">
            {isAr ? "المركز" : "Studio"}
          </h3>
          <ul className="flex flex-col gap-2.5 font-body text-body-sm text-obsidian-muted">
            <li>
              <Link to="/about" onMouseEnter={() => prefetchRoute("/about")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "من نحن" : "About Us"}
              </Link>
            </li>
            <li>
              <Link to="/packages" onMouseEnter={() => prefetchRoute("/packages")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "الباقات والأسعار" : "Packages"}
              </Link>
            </li>
            <li>
              <Link to="/gallery" onMouseEnter={() => prefetchRoute("/gallery")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "معرض الأعمال" : "Gallery"}
              </Link>
            </li>
            <li>
              <Link to="/contact" onMouseEnter={() => prefetchRoute("/contact")} className="hover:text-on-obsidian transition-colors">
                {isAr ? "احجز موعدك" : "Book a Bay"}
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-title font-semibold text-title-md text-on-obsidian">
            {isAr ? "الأحساء · الكلابية" : "Al-Ahsa Studio"}
          </h3>
          <p className="font-body text-body-sm text-on-obsidian tabular-nums">
            {isAr ? STUDIO_BUSINESS.hoursShortAr : STUDIO_BUSINESS.hoursShortEn}
          </p>
          <p className="font-body text-body-sm text-obsidian-muted">
            {isAr ? "الجمعة: مغلق" : "Friday: Closed"}
          </p>
          {subscribed ? (
            <div className="pt-1 flex items-center gap-2 text-body-sm text-success">
              <Icon name="check_circle" size={16} />
              <span>{isAr ? "تم الاشتراك بنجاح." : "Subscribed to care tips."}</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="pt-1 flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={isAr ? "بريدك لنصائح العناية" : "Email for care tips"}
                aria-label={isAr ? "بريدك لنصائح العناية" : "Email for care tips"}
                className="flex-1 min-w-0 rounded-full bg-obsidian-elevated border border-obsidian-outline px-3.5 py-2 text-body-sm text-on-obsidian placeholder:text-obsidian-muted focus:border-gold focus:ring-0"
              />
              <button
                type="submit"
                aria-label={isAr ? "اشتراك" : "Subscribe"}
                className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0 hover:bg-gold hover:text-obsidian transition-colors"
              >
                <Icon name="arrow_forward" size={16} flipRtl />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Hairline Divider & Copyright Row */}
      <div className="relative z-10 border-t border-obsidian-outline/70">
        <div className="max-w-7xl mx-auto px-page-margin py-6 flex flex-wrap items-center justify-between gap-4 font-body text-body-sm text-obsidian-muted">
          <span>
            {isAr
              ? "© 2026 AD CARS · الأحساء، المملكة العربية السعودية. جميع الحقوق محفوظة."
              : "© 2026 AD CARS · Al-Ahsa, Saudi Arabia. All rights reserved."}
          </span>
          <a
            href={STUDIO_BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-soft transition-colors"
          >
            {isAr ? "4.8★ تقييم جوجل · الكلابية" : "4.8★ Verified on Google · Al-Kilabiyah"}
          </a>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useStudio } from "../context/StudioContext";
import Icon from "./Icon";
import KineticLabel from "./KineticLabel";

export const NAV_ITEMS = [
  { to: "/", en: "Home", ar: "الرئيسية", end: true },
  { to: "/about", en: "About", ar: "من نحن" },
  { to: "/services", en: "Services", ar: "الخدمات" },
  { to: "/packages", en: "Packages", ar: "الباقات" },
  { to: "/gallery", en: "Gallery", ar: "أعمالنا" },
  { to: "/contact", en: "Contact", ar: "تواصل معنا" },
];

const routePrefetchMap = {
  "/about": () => import("../pages/AboutPage"),
  "/services": () => import("../pages/ServicesPage"),
  "/packages": () => import("../pages/PackagesPage"),
  "/gallery": () => import("../pages/GalleryPage"),
  "/contact": () => import("../pages/ContactPage"),
};

export function prefetchRoute(to) {
  const loader = routePrefetchMap[to];
  if (loader) loader();
}

export default function Header() {
  const { isAr, toggleLang, setMobileMenuOpen } = useStudio();

  return (
    <header className="relative z-20 w-full max-w-7xl mx-auto px-page-margin pt-6 pb-4 flex items-center justify-between gap-4">
      <Link to="/" className="inline-flex items-center gap-3 shrink-0 group" aria-label="NINE ROAD Home">
        <img
          src="/images/nine-road-logo.jpg"
          alt="NINE ROAD — خدمة العناية الشاملة للسيارات"
          width={160}
          height={110}
          className="h-11 md:h-12 w-auto object-contain drop-shadow-[0_6px_16px_rgba(216,166,72,0.22)] transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-obsidian/45 backdrop-blur-md text-on-obsidian border border-on-obsidian/15"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onMouseEnter={() => prefetchRoute(item.to)}
            onFocus={() => prefetchRoute(item.to)}
            className={({ isActive }) =>
              isActive
                ? "px-4 py-1.5 rounded-full bg-surface text-on-surface font-body font-medium text-label-lg transition-colors duration-200"
                : "px-4 py-1.5 rounded-full text-on-obsidian/80 hover:text-gold-soft hover:bg-white/5 font-body text-label-lg transition-colors duration-200"
            }
          >
            {isAr ? item.ar : item.en}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={toggleLang}
          className="group px-3.5 py-2 rounded-full border border-on-obsidian/15 bg-obsidian/45 backdrop-blur-md text-on-obsidian hover:border-gold hover:bg-gold hover:text-obsidian font-label text-label-sm transition-colors duration-200"
          aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
        >
          <KineticLabel
            text={isAr ? "EN" : "العربية"}
            hoverText={isAr ? "English" : "عربي"}
          />
        </button>

        <Link
          to="/contact"
          onMouseEnter={() => prefetchRoute("/contact")}
          className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-body font-semibold text-label-lg hover:bg-gold hover:text-obsidian transition-all duration-300 shrink-0 shadow-lg shadow-black/20"
        >
          <KineticLabel
            text={isAr ? "احجز موعدك" : "Book a Detail"}
            hoverText={isAr ? "اختر وقتك" : "Reserve Bay"}
          />
          <Icon
            name="arrow_forward"
            size={18}
            flipRtl
            className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label={isAr ? "فتح القائمة" : "Open menu"}
          className="lg:hidden w-10 h-10 rounded-full bg-obsidian/45 backdrop-blur-md border border-on-obsidian/15 inline-flex items-center justify-center text-on-obsidian hover:border-gold transition-colors"
        >
          <Icon name="menu" size={20} />
        </button>
      </div>
    </header>
  );
}

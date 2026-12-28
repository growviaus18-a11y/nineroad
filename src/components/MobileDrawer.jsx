import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useStudio } from "../context/StudioContext";
import { STUDIO_BUSINESS } from "../data/studioData";
import { NAV_ITEMS } from "./Header";
import Icon from "./Icon";
import KineticLabel from "./KineticLabel";

export default function MobileDrawer() {
  const { isAr, mobileMenuOpen, setMobileMenuOpen } = useStudio();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  if (!mobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        onClick={() => setMobileMenuOpen(false)}
        className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm"
      />
      <aside className="relative z-10 ms-auto w-80 max-w-full h-full bg-obsidian text-on-obsidian border-s border-obsidian-outline p-6 flex flex-col justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <img
              src="/images/nine-road-logo.png"
              alt="NINE ROAD"
              width={140}
              height={96}
              className="h-10 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={isAr ? "إغلاق القائمة" : "Close menu"}
              className="w-9 h-9 rounded-full bg-obsidian-elevated border border-obsidian-outline inline-flex items-center justify-center text-on-obsidian hover:border-gold transition-colors"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "px-4 py-3 rounded-xl bg-primary text-on-primary font-body font-semibold text-label-lg"
                    : "px-4 py-3 rounded-xl text-obsidian-muted hover:text-on-obsidian hover:bg-obsidian-elevated font-body text-label-lg transition-colors"
                }
              >
                {isAr ? item.ar : item.en}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-6 border-t border-obsidian-outline">
          <a
            href={`https://wa.me/${STUDIO_BUSINESS.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary hover:bg-gold hover:text-obsidian font-body font-semibold text-label-lg transition-colors duration-300"
          >
            <Icon name="chat" size={18} />
            <KineticLabel
              text={isAr ? "تواصل واتساب" : "Chat on WhatsApp"}
              hoverText={isAr ? "افتح المحادثة" : "Message Studio"}
            />
          </a>
          <a
            href={`tel:${STUDIO_BUSINESS.phoneRaw}`}
            dir="ltr"
            className="text-center font-label text-label-sm text-obsidian-muted hover:text-gold-soft tabular-nums transition-colors"
          >
            {STUDIO_BUSINESS.phoneDisplay}
          </a>
        </div>
      </aside>
    </div>
  );
}

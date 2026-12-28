import React from "react";
import { Link } from "react-router-dom";
import { useStudio } from "../context/StudioContext";
import { STUDIO_BUSINESS } from "../data/studioData";
import Icon from "./Icon";
import WhatsAppIcon from "./WhatsAppIcon";
import KineticLabel from "./KineticLabel";

export default function ClosingCta() {
  const { isAr } = useStudio();

  return (
    <section className="bg-obsidian text-on-obsidian py-section-md">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-label text-label-sm text-ember">
            {isAr ? "فحص مجاني للطلاء" : "Free Paint Check · Al-Kilabiyah"}
          </span>
          <h2 className="font-display font-semibold text-headline-lg-mobile md:text-headline-lg text-on-obsidian tracking-[-0.025em]">
            {isAr
              ? "مرّ علينا في المركز لفحص سيارتك مجاناً."
              : "Bring your car by for a quick inspection."}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-surface text-on-surface font-body font-semibold text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-300"
          >
            <KineticLabel
              text={isAr ? "احجز موعدك الآن" : "Book Your Detail"}
              hoverText={isAr ? "احجز فحصك" : "Reserve Your Bay"}
            />
            <Icon
              name="arrow_forward"
              size={18}
              flipRtl
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
            />
          </Link>
          <a
            href={`https://wa.me/${STUDIO_BUSINESS.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-obsidian font-body font-bold text-label-lg hover:bg-[#1EBE5D] transition-colors duration-300"
          >
            <WhatsAppIcon size={18} />
            <span>{isAr ? "واتساب مباشر" : "WhatsApp Us"}</span>
          </a>
          <a
            href={`tel:${STUDIO_BUSINESS.phoneRaw}`}
            dir="ltr"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-obsidian-outline bg-obsidian-elevated text-on-obsidian font-body text-label-lg hover:border-gold hover:bg-gold hover:text-obsidian transition-colors duration-300 tabular-nums"
          >
            <Icon name="call" size={16} />
            <KineticLabel
              text={STUDIO_BUSINESS.phoneDisplay}
              hoverText={isAr ? "اتصل بالمركز" : "Call Studio"}
            />
          </a>
        </div>
      </div>
    </section>
  );
}

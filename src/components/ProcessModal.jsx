import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useStudio } from "../context/StudioContext";
import { PROCESS_STAGES } from "../data/studioData";
import Icon from "./Icon";

export default function ProcessModal() {
  const { isAr, processModalOpen, setProcessModalOpen } = useStudio();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && processModalOpen) setProcessModalOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [processModalOpen, setProcessModalOpen]);

  if (!processModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={() => setProcessModalOpen(false)}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="process-modal-title"
        className="relative z-10 w-full max-w-2xl rounded-xl bg-obsidian text-on-obsidian border border-obsidian-outline p-6 md:p-8 flex flex-col gap-6 shadow-2xl animate-card-in"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-sm uppercase text-ember">
              {isAr ? "داخل مركز الأحساء" : "INSIDE THE AL-AHSA BAY"}
            </span>
            <h3 id="process-modal-title" className="font-headline text-headline-md text-on-obsidian mt-1">
              {isAr ? "رحلة سيارتك في 5 مراحل دقيقة" : "Five stages. Zero shortcuts."}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setProcessModalOpen(false)}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="w-9 h-9 rounded-full bg-obsidian-elevated border border-obsidian-outline inline-flex items-center justify-center text-on-obsidian hover:border-obsidian-muted"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-lg bg-obsidian-elevated border border-obsidian-outline p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-ember">{stage.step}</span>
                <Icon name={stage.icon} size={18} className="text-ember" />
              </div>
              <h4 className="font-headline text-title-md text-on-obsidian">
                {isAr ? stage.titleAr : stage.titleEn}
              </h4>
              <p className="font-body text-body-sm text-obsidian-muted">
                {isAr ? stage.descAr : stage.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-obsidian-outline">
          <span className="font-body text-body-sm text-obsidian-muted">
            {isAr
              ? "توثيق كامل بالصور عبر واتساب في كل مرحلة."
              : "High-res WhatsApp progress photos delivered at every stage."}
          </span>
          <Link
            to="/contact"
            onClick={() => setProcessModalOpen(false)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-body text-label-lg hover:opacity-90"
          >
            <span>{isAr ? "احجز موعدك الآن" : "Book Your Detail"}</span>
            <Icon name="arrow_forward" size={18} flipRtl />
          </Link>
        </div>
      </div>
    </div>
  );
}

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getStudioStatus } from "../data/studioData";

const LANG_KEY = "ad_cars_lang";
const BUILD_KEY = "ad_cars_selected_build";

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  });

  const [selectedBuild, setSelectedBuildState] = useState(() => {
    try {
      const raw = localStorage.getItem(BUILD_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [processModalOpen, setProcessModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const setLang = (nextLang) => {
    const normalized = nextLang === "ar" ? "ar" : "en";
    setLangState(normalized);
    try {
      localStorage.setItem(LANG_KEY, normalized);
    } catch {}
  };

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  const setSelectedBuild = (build) => {
    setSelectedBuildState(build);
    try {
      if (build) {
        localStorage.setItem(BUILD_KEY, JSON.stringify(build));
      } else {
        localStorage.removeItem(BUILD_KEY);
      }
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const studioStatus = useMemo(() => getStudioStatus(lang), [lang]);

  const value = useMemo(
    () => ({
      lang,
      isAr: lang === "ar",
      setLang,
      toggleLang,
      studioStatus,
      selectedBuild,
      setSelectedBuild,
      processModalOpen,
      setProcessModalOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
    }),
    [lang, studioStatus, selectedBuild, processModalOpen, mobileMenuOpen]
  );

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error("useStudio must be used inside StudioProvider");
  return ctx;
}

import React, { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { StudioProvider } from "./context/StudioContext";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import MobileDrawer from "./components/MobileDrawer";
import ProcessModal from "./components/ProcessModal";
import IntroReveal from "./components/IntroReveal";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const PackagesPage = lazy(() => import("./pages/PackagesPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] bg-obsidian text-on-obsidian flex items-center justify-center">
      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-obsidian-elevated border border-obsidian-outline">
        <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
        <span className="font-label text-label-sm uppercase text-obsidian-muted">
          Loading AD CARS Studio...
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <StudioProvider>
        <IntroReveal onComplete={() => setIntroDone(true)} />
        <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
          <main className="flex-1 flex flex-col">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage introDone={introDone} />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />

                {/* Seamless redirects from legacy .html URLs */}
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/about.html" element={<Navigate to="/about" replace />} />
                <Route path="/services.html" element={<Navigate to="/services" replace />} />
                <Route path="/packages.html" element={<Navigate to="/packages" replace />} />
                <Route path="/gallery.html" element={<Navigate to="/gallery" replace />} />
                <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
          <MobileDrawer />
          <ProcessModal />
        </div>
      </BrowserRouter>
    </StudioProvider>
    </MotionConfig>
  );
}

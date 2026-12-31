import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Layout/Navbar";


// Pages
import Footer from "./components/Layout/Footer";
import ProtectedRoute from './components/ProtectedRoute';
import PremiumCursor from "./components/Premium/PremiumCursor";
import { Link } from "react-router-dom";

const Home = lazy(() => import("./components/Pages/Home"));
const Contact = lazy(() => import("./components/Pages/Contact"));
const About = lazy(() => import("./components/home/About"));
const Services = lazy(() => import("./components/Pages/Services"));
const ServicePage = lazy(() => import("./components/Pages/ServicePage"));
const Countries = lazy(() => import("./components/Pages/Countries"));
const ConsultationForm = lazy(() => import("./components/Forms/ConsultancyForm"));
const FAQ = lazy(() => import("./components/Pages/FAQ"));
const DocumentChecklist = lazy(() => import("./components/Pages/DocumentChecklist"));
const Process = lazy(() => import("./components/Pages/Process"));
const AdminPanel = lazy(() => import("./Admin/AdminPanel"));
const AdminLogin = lazy(() => import("./components/adminLogin"));
const NotFound = lazy(() => import("./components/Pages/NotFound"));

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    document.documentElement.classList.add("scroll-motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });

    const observe = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(".reveal-up") && !node.classList.contains("is-visible")) observer.observe(node);
      node.querySelectorAll?.(".reveal-up:not(.is-visible)").forEach((element) => observer.observe(element));
    };
    document.querySelectorAll(".reveal-up:not(.is-visible)").forEach((element) => observer.observe(element));
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(observe)));
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("scroll-motion-ready");
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <main key={location.pathname} className="page-enter flex-grow">
      <Suspense fallback={<div className="min-h-[60vh] bg-slate-50 px-6 py-20 text-center text-sm font-bold text-slate-500">Loading CAIALS...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/faqs" element={<Navigate to="/faq" replace />} />
        <Route path="/document-checklist" element={<DocumentChecklist />} />
        <Route path="/process" element={<Process />} />
        <Route path="/consultation" element={<ConsultationForm />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route path="/:slug" element={<ServicePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </main>
  );
}

function FloatingConsultation() {
  const { pathname } = useLocation();
  if (pathname === "/login" || pathname === "/admin") return null;
  return (
    <Link to="/consultation" className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-red-900/25 transition hover:-translate-y-1 hover:bg-red-800 focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300" aria-label="Book a consultation">
      <span aria-hidden="true">✦</span> Consultation
    </Link>
  );
}

export function AppContent() {
  return (
      <div className="flex flex-col min-h-screen">
        
        {/* Navbar always visible */}
        {/* Start directly on the site; no blocking intro screen. */}

        <Navbar />
        <PremiumCursor />
        <FloatingConsultation />

        {/* Page Content */}
        <AnimatedRoutes />
        <Footer/>

      </div>
  );
}

function App() {
  return <Router><AppContent /></Router>;
}

export default App;

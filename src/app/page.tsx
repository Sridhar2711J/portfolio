"use client";

import { useState } from "react";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ResumeSection from "@/components/sections/ResumeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import ContactSection from "@/components/sections/ContactSection";
import { CheckCircle2, XCircle, X } from "lucide-react";

export default function Home() {
  const { data, loading, error } = usePortfolioData();
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const response = await fetch("/api/download");
      if (!response.ok) {
        throw new Error("Failed to download resume. Please try again.");
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sridhar_Jayaraman.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      
      showToast("Resume downloaded successfully!", "success");
    } catch (err: any) {
      console.error("Download error:", err);
      showToast(err.message || "Something went wrong.", "error");
    } finally {
      setIsDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-sm text-accent-gray animate-pulse font-medium">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center px-4">
        <h2 className="text-2xl font-bold text-red-500">Error Loading Portfolio</h2>
        <p className="text-accent-gray">Please check your configuration and try again.</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background">
      {/* 1. Hero Section */}
      <HeroSection
        data={data}
        onDownloadResume={handleDownload}
        isDownloading={isDownloading}
      />

      {/* 2. About Section */}
      <AboutSection data={data} />

      {/* 3. Skills Section */}
      <SkillsSection data={data} />

      {/* 4. Resume Section */}
      <ResumeSection
        data={data}
        onDownloadResume={handleDownload}
        isDownloading={isDownloading}
      />

      {/* 5. Projects Section */}
      <ProjectsSection data={data} />

      {/* 6. Certificates Section */}
      <CertificatesSection data={data} />

      {/* 7. Contact Section */}
      <ContactSection data={data} />

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-slide-up flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md px-5 py-4 shadow-xl transition-all duration-300">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xl ${
              toast.type === "success"
                ? "bg-emerald-500/10 text-emerald-500"
                : "bg-rose-500/10 text-rose-500"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <XCircle className="h-5 w-5" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-800">{toast.message}</span>
          </div>
          <button
            onClick={() => setToast(null)}
            className="ml-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

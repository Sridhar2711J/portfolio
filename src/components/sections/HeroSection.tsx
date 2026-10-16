"use client";

import Image from "next/image";
import { PortfolioData } from "@/hooks/usePortfolioData";
import { Code2, Database, Globe, Cpu, ArrowRight, Download } from "lucide-react";

interface HeroSectionProps {
  data: PortfolioData;
  onDownloadResume: () => void;
  isDownloading: boolean;
}

export default function HeroSection({
  data,
  onDownloadResume,
  isDownloading,
}: HeroSectionProps) {
  const { hero, personal, about } = data;

  const renderFloatingBadgeIcon = (icon: string) => {
    switch (icon.toLowerCase()) {
      case "react":
        return <Globe className="h-5 w-5 text-sky-400" />;
      case "cpp":
        return <Code2 className="h-5 w-5 text-indigo-500" />;
      case "csharp":
        return <Cpu className="h-5 w-5 text-purple-600" />;
      case "php":
        return <Globe className="h-5 w-5 text-violet-500" />;
      case "database":
      case "sql":
        return <Database className="h-5 w-5 text-teal-500" />;
      default:
        return <Code2 className="h-5 w-5 text-primary" />;
    }
  };

  const badgePositions = [
    "top-12 left-0 md:-left-8",
    "top-20 right-0 md:-right-8",
    "bottom-16 left-6 md:-left-12",
    "bottom-32 right-2 md:-right-6",
    "top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2",
  ];

  const handleScrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", "#about");
    }
  };

  return (
    <section id="home" className="relative overflow-hidden scroll-mt-20">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-10 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-primary-light/40 dark:bg-primary-light/5 blur-3xl"></div>

      {/* Hero Content */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Text Column */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary">
                <span className="h-2 w-2 rounded-full bg-primary animate-ping"></span>
                <span>{personal.availability}</span>
              </div>

              <h1 className="animate-fade-in-up text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                <span className="block text-foreground">
                  {hero.welcomeText}{" "}
                  <span className="text-primary font-black animate-pulse">!</span>
                </span>
                <span className="block mt-2 text-[#1e293b] font-bold">
                  {hero.highlightText}
                </span>
              </h1>
              <p className="animate-fade-in-up delay-150 max-w-2xl text-lg text-accent-gray leading-relaxed font-light">
                {hero.subText}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up delay-300 flex flex-wrap gap-4">
              <a
                href="#about"
                onClick={handleScrollToAbout}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-primary-hover shadow-lg shadow-primary/20 hover:shadow-primary/30"
              >
                {hero.ctaText}
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isDownloading}
                className="group inline-flex items-center gap-2 rounded-full border border-primary px-8 py-4 text-base font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white shadow-md hover:shadow-lg hover:shadow-primary/10 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isDownloading ? "Downloading..." : "Download Resume"}
                {isDownloading ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent group-hover:border-white"></span>
                ) : (
                  <Download className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                )}
              </button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="relative lg:col-span-5 flex justify-center py-8">
            
            {/* Soft Gray Curving Wave background */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] rounded-full bg-subtle-bg border border-card-border/80"></div>
            </div>

            {/* Main Image Avatar Container */}
            <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] overflow-visible animate-scale-in delay-200">
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border-4 border-card-border bg-card-bg shadow-xl">
                <Image
                  src="/profile2.jpg"
                  alt={personal.name}
                  fill
                  sizes="(max-width: 768px) 300px, 380px"
                  priority
                  className="object-cover object-top"
                />
              </div>

              {/* Floating Badges */}
              {hero.floatingBadges.map((badge, idx) => {
                const position = badgePositions[idx % badgePositions.length];
                const animDelay = `${idx * 0.5}s`;
                return (
                  <div
                    key={idx}
                    className={`absolute ${position} animate-float flex items-center gap-2 rounded-2xl border border-card-border bg-card-bg px-4 py-2.5 shadow-lg transition-all duration-300 hover:scale-110`}
                    style={{ animationDelay: animDelay }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-subtle-bg">
                      {renderFloatingBadgeIcon(badge.icon)}
                    </div>
                    <span className="text-xs font-semibold text-foreground/90">{badge.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Info/Stats Summary Bar */}
      <div className="border-t border-b border-card-border bg-subtle-bg/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-3">
            {about.stats.map((stat, index) => {
              const delayClass = index === 0 ? "delay-100" : index === 1 ? "delay-200" : "delay-300";
              return (
                <div key={index} className={`text-center animate-fade-in-up ${delayClass}`}>
                  <div className="text-3xl font-extrabold text-primary md:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-sm font-medium text-accent-gray uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { PortfolioData } from "@/hooks/usePortfolioData";
import { Briefcase, GraduationCap, Calendar, Download } from "lucide-react";

interface ResumeSectionProps {
  data: PortfolioData;
  onDownloadResume?: () => void;
  isDownloading?: boolean;
}

export default function ResumeSection({
  data,
  onDownloadResume,
  isDownloading,
}: ResumeSectionProps) {
  const { resume } = data;

  const renderTimelineItem = (
    item: { id: string; role?: string; degree?: string; company?: string; institution?: string; duration: string; description: string },
    type: "work" | "edu",
    index: number = 0
  ) => {
    const Icon = type === "work" ? Briefcase : GraduationCap;
    const title = item.role || item.degree;
    const organization = item.company || item.institution;
    const delayClass = `delay-${((index % 4) + 1) * 150}`;

    return (
      <div key={item.id} className={`relative pl-8 pb-10 last:pb-0 animate-fade-in-up ${delayClass}`}>
        {/* Vertical Line */}
        <div className="absolute left-4 top-0 h-full w-[2px] bg-card-border -translate-x-1/2"></div>

        {/* Circle Dot with Icon */}
        <div className="absolute left-4 top-1 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary border-4 border-background text-white shadow-sm">
          <Icon className="h-3.5 w-3.5" />
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-card-border bg-[#f8fafc] p-6 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">
              <Calendar className="h-3.5 w-3.5" />
              {item.duration}
            </span>
          </div>
          <h4 className="text-lg font-bold text-foreground">{title}</h4>
          <h5 className="text-sm font-semibold text-primary/80 mb-3">{organization}</h5>
          <p className="text-sm text-accent-gray font-light leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section id="resume" className="relative scroll-mt-20 py-20 lg:py-28 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-primary/5 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-base font-semibold uppercase tracking-wider text-primary">
            History
          </h2>
          <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            My Professional Timeline
          </h3>
          <p className="mt-4 text-lg text-accent-gray font-light">
            A comprehensive look at my professional experience, internships, and educational qualifications.
          </p>
          <div className="mt-4 h-1.5 w-16 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Timeline Columns Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* Left Column: Professional Experience & Internships */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2 animate-fade-in-up delay-75">
                <Briefcase className="h-6 w-6 text-primary" />
                Work Experience & Internships
              </h3>

              <div className="relative border-l border-transparent">
                {resume.experience && resume.experience.map((item, idx) => renderTimelineItem(item, "work", idx))}

                {resume.internships && resume.internships.length > 0 && (
                  <div className="pt-6">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-accent-gray mb-6 ml-4 animate-fade-in-up delay-150">
                      Internship Projects
                    </h4>
                    {resume.internships.map((item, idx) => renderTimelineItem(item, "work", idx + (resume.experience?.length || 0)))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Education (College & School) */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2 animate-fade-in-up delay-75">
                <GraduationCap className="h-6 w-6 text-primary" />
                Education (College & School)
              </h3>

              <div className="relative border-l border-transparent">
                {resume.college && resume.college.map((item, idx) => renderTimelineItem(item, "edu", idx))}

                {resume.school && resume.school.length > 0 && (
                  <div className="pt-6">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-accent-gray mb-6 ml-4 animate-fade-in-up delay-150">
                      School Education
                    </h4>
                    {resume.school.map((item, idx) => renderTimelineItem(item, "edu", idx + (resume.college?.length || 0)))}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Download CV CTA */}
        {onDownloadResume && (
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={onDownloadResume}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/30 transition-all duration-300 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {isDownloading ? "Downloading Resume..." : "Download Complete Resume (PDF)"}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

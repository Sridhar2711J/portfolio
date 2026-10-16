"use client";

import { PortfolioData } from "@/hooks/usePortfolioData";
import { Award, Code, Server, Layout, Layers } from "lucide-react";

interface SkillsSectionProps {
  data: PortfolioData;
}

export default function SkillsSection({ data }: SkillsSectionProps) {
  const { skills } = data;

  // Group skills by category
  const categories = skills.reduce((acc: Record<string, typeof skills>, skill) => {
    const cat = skill.category || "General";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "frontend":
        return <Layout className="h-6 w-6 text-primary" />;
      case "backend":
        return <Server className="h-6 w-6 text-indigo-500" />;
      case "databases":
        return <Layers className="h-6 w-6 text-teal-500" />;
      case "languages":
        return <Code className="h-6 w-6 text-amber-500" />;
      case "tools":
      case "design tools":
      default:
        return <Award className="h-6 w-6 text-sky-500" />;
    }
  };

  return (
    <section id="skills" className="relative scroll-mt-20 py-20 lg:py-28 bg-[#fbfcfd] border-t border-card-border overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-primary/5 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-base font-semibold uppercase tracking-wider text-primary">
            Expertise
          </h2>
          <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            My Technical Skills
          </h3>
          <p className="mt-4 text-lg text-accent-gray font-light">
            A breakdown of my professional toolkit and technical proficiencies over years of development.
          </p>
          <div className="mt-4 h-1.5 w-16 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {Object.keys(categories).map((catName, catIdx) => {
            const delayClass = `delay-${(catIdx + 1) * 150}`;
            return (
              <div
                key={catName}
                className={`rounded-3xl border border-card-border bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in-up ${delayClass}`}
              >
                <div className="flex items-center gap-3 mb-6 border-b border-card-border pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light/50">
                    {getCategoryIcon(catName)}
                  </div>
                  <h4 className="text-xl font-bold text-foreground">{catName}</h4>
                </div>

                {/* Skills List in Category */}
                <div className="space-y-5">
                  {categories[catName].map((skill, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-foreground/90">{skill.name}</span>
                        <span className="font-bold text-primary">{skill.percentage}%</span>
                      </div>
                      
                      {/* Progress Bar Container */}
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
                          style={{ width: `${skill.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

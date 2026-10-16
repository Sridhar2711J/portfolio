"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Github, Linkedin, Instagram } from "@/components/SocialIcons";
import { usePortfolioData } from "@/hooks/usePortfolioData";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { data } = usePortfolioData();

  const navItems = [
    { id: "home", label: "Home", href: "/#home" },
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "resume", label: "Resume", href: "/#resume" },
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "certificates", label: "Certificates", href: "/#certificates" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: data?.personal?.socials?.instagram || "https://instagram.com" },
    { icon: Linkedin, href: data?.personal?.socials?.linkedin || "https://linkedin.com" },
    { icon: Github, href: data?.personal?.socials?.github || "https://github.com" },
  ];

  // ScrollSpy to highlight the active section while scrolling
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", "about", "skills", "resume", "projects", "certificates", "contact"];

    const handleScroll = () => {
      // If user is at top of page
      if (window.scrollY < 80) {
        setActiveSection("home");
        return;
      }

      // If user is scrolled near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection("contact");
        return;
      }

      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${sectionId}`);
        setActiveSection(sectionId);
      }
    }
    setMobileMenuOpen(false);
  };

  const isItemActive = (item: { id: string; href: string }) => {
    if (pathname === "/") {
      return activeSection === item.id;
    }
    return pathname === `/${item.id}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border bg-background/90 backdrop-blur-md transition-all duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-1.5 font-bold text-2xl tracking-tight"
        >
          <span className="text-primary font-extrabold">SJ</span>
          <span className="text-[#13b593] dark:text-[#14cfab]">Developer</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                isItemActive(item)
                  ? "bg-primary text-white shadow-sm shadow-primary/20 font-semibold"
                  : "text-foreground/80 hover:text-primary hover:bg-subtle-bg"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side Controls */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-3 border-r border-card-border pr-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-primary transition-colors duration-200"
                  aria-label="Social Link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile Hamburger Menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl hover:bg-subtle-bg text-foreground/80 hover:text-primary transition-all duration-200 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-card-border bg-background px-4 py-4 space-y-3 shadow-xl animate-slide-up">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-4 py-2.5 rounded-xl text-base font-medium transition-all ${
                  isItemActive(item)
                    ? "bg-primary text-white font-semibold"
                    : "text-foreground/80 hover:text-primary hover:bg-subtle-bg"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-card-border flex justify-around">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full hover:bg-subtle-bg text-foreground/60 hover:text-primary transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

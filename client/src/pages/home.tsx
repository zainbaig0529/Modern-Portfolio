import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    // Parallax scrolling effect
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax');
      
      parallaxElements.forEach((element, index) => {
        const rate = scrolled * -0.5 * (index + 1) * 0.1;
        (element as HTMLElement).style.transform = `translateY(${rate}px)`;
      });
    };

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleParallax();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Theme Toggle */}
      <Button
        onClick={toggleTheme}
        size="icon"
        className="fixed top-8 right-8 z-50 glassmorphic hover:scale-110 transition-transform"
        data-testid="theme-toggle"
      >
        {theme === "light" ? (
          <Moon className="h-5 w-5 text-blue-600" />
        ) : (
          <Sun className="h-5 w-5 text-yellow-400" />
        )}
        <span className="sr-only">Toggle theme</span>
      </Button>

      {/* Hero Section */}
      <HeroSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}

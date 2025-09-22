import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";
import { ParticlesBackground } from "./particles-background";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { hasIntersected } = useIntersectionObserver({ ref: heroRef });

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      const headerOffset = 100;
      const elementPosition = projectsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const headerOffset = 100;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Particle Effects */}
      <ParticlesBackground />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className={`reveal-text mb-8 ${hasIntersected ? "revealed" : ""}`}>
          <h1 className="text-6xl md:text-8xl font-bold mb-6" data-testid="hero-title">
            Hello, I'm{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Zain
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground typewriter mb-8" data-testid="hero-subtitle">
            Software Engineer • Full-Stack Developer • Problem Solver
          </p>
        </div>

        <div className="glassmorphic rounded-lg p-8 inline-block">
          <div className={`reveal-text ${hasIntersected ? "revealed" : ""}`}>
            <p className="text-lg mb-6" data-testid="hero-description">
              Passionate about building scalable applications and delivering exceptional user experiences
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                onClick={scrollToProjects}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform"
                data-testid="button-view-projects"
              >
                View Projects
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-muted hover:scale-105 transition-transform"
                data-testid="button-download-resume"
              >
                <a
                  href="https://zainbaig.netlify.app/2ndDeliverable.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Download Resume
                </a>
              </Button>
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-border hover:bg-muted hover:scale-105 transition-transform"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-muted hover:scale-105 transition-transform"
                data-testid="button-github"
              >
                <a
                  href="https://github.com/zainbaig0529"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-muted hover:scale-105 transition-transform"
                data-testid="button-linkedin"
              >
                <a
                  href="https://www.linkedin.com/in/zain-baig1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

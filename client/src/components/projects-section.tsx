import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FileText } from "lucide-react";
import { SiGooglecolab } from "react-icons/si";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import type { Project } from "@shared/schema";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { hasIntersected } = useIntersectionObserver({ ref: sectionRef });

  const { data: projects, isLoading, error } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  if (error) {
    return (
      <section className="py-20 px-6" data-testid="projects-error">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-destructive">Failed to load projects. Please try again later.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 px-6 parallax"
      data-testid="projects-section"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-4 reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="projects-title">
            Featured Projects
          </h2>
          <p className={`text-xl text-muted-foreground reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="projects-subtitle">
            Showcasing my latest work and contributions
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-loading">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="glassmorphic rounded-xl p-6 animate-pulse">
                <div className="mb-4 h-48 bg-muted rounded-lg" />
                <div className="h-6 bg-muted rounded mb-2" />
                <div className="h-4 bg-muted rounded mb-4" />
                <div className="flex justify-between">
                  <div className="flex space-x-2">
                    <div className="h-6 w-16 bg-muted rounded" />
                    <div className="h-6 w-16 bg-muted rounded" />
                  </div>
                  <div className="flex space-x-2">
                    <div className="h-6 w-6 bg-muted rounded" />
                    <div className="h-6 w-6 bg-muted rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="projects-grid">
            {projects?.map((project, index) => (
              <div
                key={project.id}
                className="project-card glassmorphic rounded-xl p-6"
                data-testid={`project-card-${project.id}`}
              >
                <div className={`reveal-text ${hasIntersected ? "revealed" : ""}`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="mb-4 relative overflow-hidden rounded-lg">
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} - ${project.description}`}
                      className="w-full h-48 object-cover transition-transform hover:scale-110"
                      data-testid={`project-image-${project.id}`}
                    />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2" data-testid={`project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`project-description-${project.id}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-2" data-testid={`project-technologies-${project.id}`}>
                      {project.technologies?.slice(0, 2).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      {project.githubUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="hover:text-primary transition-colors"
                          data-testid={`project-github-${project.id}`}
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on ${project.id === "5" ? "Google Colab" : "GitHub"}`}
                          >
                            {project.id === "5" ? (
                              <SiGooglecolab className="h-4 w-4" />
                            ) : (
                              <Github className="h-4 w-4" />
                            )}
                          </a>
                        </Button>
                      )}
                      
                      {project.liveUrl && (
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="hover:text-primary transition-colors"
                          data-testid={`project-live-${project.id}`}
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} live demo`}
                          >
                            {project.liveUrl.includes('.pdf') ? (
                              <FileText className="h-4 w-4" />
                            ) : (
                              <ExternalLink className="h-4 w-4" />
                            )}
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
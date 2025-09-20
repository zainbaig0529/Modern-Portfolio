import { useRef, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import type { Skill } from "@shared/schema";

const techIcons = [
  { name: "JavaScript", icon: "fab fa-js-square", color: "text-yellow-400" },
  { name: "React", icon: "fab fa-react", color: "text-blue-400" },
  { name: "Node.js", icon: "fab fa-node-js", color: "text-green-400" },
  { name: "Python", icon: "fab fa-python", color: "text-blue-500" },
  { name: "Java", icon: "fab fa-java", color: "text-red-500" },
  { name: "Database", icon: "fas fa-database", color: "text-orange-400" },
  { name: "Git", icon: "fab fa-git-alt", color: "text-orange-500" },
  { name: "Docker", icon: "fab fa-docker", color: "text-blue-600" },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver({ ref: sectionRef });
  const { hasIntersected: skillsIntersected } = useIntersectionObserver({ ref: skillsRef });
  const [animateSkills, setAnimateSkills] = useState(false);

  const { data: skills, isLoading, error } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
  });

  useEffect(() => {
    if (skillsIntersected && !animateSkills) {
      const timer = setTimeout(() => {
        setAnimateSkills(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [skillsIntersected, animateSkills]);

  if (error) {
    return (
      <section className="py-20 px-6" data-testid="skills-error">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-destructive">Failed to load skills. Please try again later.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 parallax"
      data-testid="skills-section"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold mb-4 reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="skills-title">
            Skills & Technologies
          </h2>
          <p className={`text-xl text-muted-foreground reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="skills-subtitle">
            Tools and technologies I work with
          </p>
        </div>

        {/* Technology Icons */}
        <div className={`grid grid-cols-4 md:grid-cols-8 gap-6 mb-16 reveal-text ${hasIntersected ? "revealed" : ""}`} data-testid="tech-icons-grid">
          {techIcons.map((tech, index) => (
            <div
              key={tech.name}
              className="tech-icon text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`tech-icon-${tech.name.toLowerCase().replace(/\./g, '-')}`}
            >
              <i className={`${tech.icon} text-4xl ${tech.color} mb-2`} />
              <p className="text-sm">{tech.name}</p>
            </div>
          ))}
        </div>

        {/* Skill Bars */}
        <div
          ref={skillsRef}
          className={`glassmorphic rounded-xl p-8 reveal-text ${hasIntersected ? "revealed" : ""}`}
          data-testid="skill-bars-container"
        >
          {isLoading ? (
            <div className="space-y-6" data-testid="skills-loading">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="flex justify-between mb-2">
                    <div className="h-4 bg-muted rounded w-24" />
                    <div className="h-4 bg-muted rounded w-12" />
                  </div>
                  <div className="skill-bar">
                    <div className="h-2 bg-muted rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6" data-testid="skills-list">
              {skills?.map((skill, index) => (
                <div key={skill.id} className="skill-item" data-testid={`skill-item-${skill.name.toLowerCase().replace(/\./g, '-')}`}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium" data-testid={`skill-name-${skill.name.toLowerCase().replace(/\./g, '-')}`}>
                      {skill.name}
                    </span>
                    <span className="text-muted-foreground" data-testid={`skill-percentage-${skill.name.toLowerCase().replace(/\./g, '-')}`}>
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className={`skill-progress ${animateSkills ? "animate" : ""}`}
                      style={{
                        width: animateSkills ? `${skill.percentage}%` : "0%",
                        animationDelay: `${index * 0.2}s`,
                      }}
                      data-testid={`skill-progress-${skill.name.toLowerCase().replace(/\./g, '-')}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

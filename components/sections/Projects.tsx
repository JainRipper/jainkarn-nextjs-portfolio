import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);
  const earlierProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeading
        label="Projects"
        title="Personal Projects"
        subtitle="Things I’ve built, experimented with and learned from."
      />
      <div className="project-list">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      {earlierProjects.length > 0 && (
        <div className="archive-projects">
          <div className="archive-projects-heading">
            <p className="section-label">Earlier work</p>
            <h3>Projects built before AI-assisted development</h3>
            <p>
              Original personal projects preserved from their source code and
              published as live demos.
            </p>
          </div>
          <div className="archive-project-grid">
            {earlierProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

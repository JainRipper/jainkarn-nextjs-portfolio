import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveProjects } from "@/components/sections/ArchiveProjects";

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
        <ArchiveProjects projects={earlierProjects} />
      )}
    </section>
  );
}

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { SkillTag } from "@/components/ui/SkillTag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={project.featured ? "project-card" : "project-card compact"}
    >
      <div className="project-image-wrap">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={720}
          height={430}
          preload={project.featured}
        />
      </div>
      <div className="project-copy">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="status-pill">{project.status}</span>
        </div>
        <details className="expandable-copy project-description">
          <summary>
            <span>{project.description}</span>
            {project.descriptionDetails?.length ? (
              <>
                <span className="read-more more">Read more</span>
                <span className="read-more less">Show less</span>
              </>
            ) : null}
          </summary>
          {project.descriptionDetails?.length ? (
            <div className="expanded-copy">
              {project.descriptionDetails.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </details>
        <div
          className="tag-list"
          aria-label={`${project.name} technology stack`}
        >
          {project.stack.map((technology) => (
            <SkillTag key={technology}>{technology}</SkillTag>
          ))}
        </div>
        <details>
          <summary>Key features</summary>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
        <div className="project-links">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            title={`Open ${project.name} live website`}
          >
            Live website <ExternalLink aria-hidden="true" />
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              title={`Open ${project.name} source code on GitHub`}
            >
              GitHub <ExternalLink aria-hidden="true" />
            </a>
          )}
          {project.detailsUrl && (
            <a
              href={project.detailsUrl}
              title={`View ${project.name} project details`}
            >
              Project details
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

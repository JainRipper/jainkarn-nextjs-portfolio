import { Building2 } from "lucide-react";
import Image from "next/image";
import type { Experience } from "@/types";
import { SkillTag } from "@/components/ui/SkillTag";

export function ExperienceItem({ item }: { item: Experience }) {
  const companyLogo = (
    <span className={item.logo ? "company-icon has-logo" : "company-icon"}>
      {item.logo ? (
        <Image src={item.logo} alt="" width={48} height={48} />
      ) : (
        <Building2 aria-hidden="true" />
      )}
    </span>
  );

  return (
    <article className="experience-item">
      <div className="experience-meta">
        {item.companyUrl ? (
          <a
            className="company-logo-link"
            href={item.companyUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit ${item.company} website`}
            title={`Visit ${item.company} website`}
          >
            {companyLogo}
          </a>
        ) : (
          companyLogo
        )}
        <div>
          <h3>
            {item.companyUrl ? (
              <a
                className="company-name-link"
                href={item.companyUrl}
                target="_blank"
                rel="noreferrer"
                title={`Visit ${item.company} website`}
              >
                {item.company}
              </a>
            ) : (
              item.company
            )}
          </h3>
          <p>{item.role}</p>
          <p className="muted">{item.period}</p>
        </div>
      </div>
      <div className="experience-copy">
        {item.project && <p className="project-name">{item.project}</p>}
        <p>{item.description}</p>
        <p className="technology-label">Technologies</p>
        <div className="tag-list">
          {item.technologies.map((technology) => (
            <SkillTag key={technology}>{technology}</SkillTag>
          ))}
        </div>
      </div>
    </article>
  );
}

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-title"
    >
      <SectionHeading label="Education" title="Academic Background" />
      <div className="education-grid">
        {education.map((item) => (
          <article className="education-item" key={item.institution}>
            <span className="education-logo">
              <Image
                src={item.logo}
                alt={item.logoAlt}
                width={64}
                height={64}
              />
            </span>
            <div>
              <h3>{item.institution}</h3>
              <p>{item.qualification}</p>
              <p className="muted">
                {item.period} · {item.location}
              </p>
              {item.academicProject && (
                <p className="academic-project">
                  Academic Project:{" "}
                  {item.academicProjectUrl ? (
                    <a
                      href={item.academicProjectUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={`View ${item.academicProject} academic project`}
                    >
                      {item.academicProject}
                      <ExternalLink aria-hidden="true" />
                    </a>
                  ) : (
                    item.academicProject
                  )}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { earlierExperience, experience } from "@/data/experience";
import { ExperienceItem } from "@/components/ui/ExperienceItem";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
    >
      <SectionHeading label="Career" title="Work Experience" />
      {experience.map((item) => (
        <ExperienceItem key={`${item.company}-${item.period}`} item={item} />
      ))}
      <details className="earlier-experience">
        <summary>View earlier experience</summary>
        <div className="earlier-list">
          {earlierExperience.map((item) => (
            <ExperienceItem
              key={`${item.company}-${item.period}`}
              item={item}
            />
          ))}
        </div>
      </details>
    </section>
  );
}

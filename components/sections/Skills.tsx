import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillTag } from "@/components/ui/SkillTag";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeading label="Toolkit" title="Technical Skills" />
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.category}>
            <h3>{group.category}</h3>
            <div className="tag-list">
              {group.skills.map((skill) => (
                <SkillTag key={skill}>{skill}</SkillTag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

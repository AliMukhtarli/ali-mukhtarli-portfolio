import { education } from "@/data/portfolio";
import { ExperienceCard } from "./ExperienceCard";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Studies"
          title="Education"
          subtitle="Bachelor of Science in Computer Engineering."
        />

        <div className="relative">
          {education.map((item, index) => (
            <ExperienceCard key={item.organization} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

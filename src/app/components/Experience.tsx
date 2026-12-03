import { experience } from "@/data/portfolio";
import { ExperienceCard } from "./ExperienceCard";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Career"
          title="Experience"
          subtitle="Frontend development and a mobile internship."
        />

        <div className="relative">
          {experience.map((item, index) => (
            <ExperienceCard key={`${item.organization}-${item.title}`} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

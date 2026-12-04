import { leadership } from "@/data/portfolio";
import { ExperienceCard } from "./ExperienceCard";
import { SectionHeader } from "./SectionHeader";

export function Leadership() {
  return (
    <section id="leadership" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Community"
          title="Leadership & Volunteering"
          subtitle="Leadership, team coordination, and event operations."
        />

        <div className="relative">
          {leadership.map((item, index) => (
            <ExperienceCard key={`${item.organization}-${item.title}`} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

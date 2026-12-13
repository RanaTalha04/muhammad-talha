import { BarChart3, Brain, MessageSquareText, Server, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/skills";

/** Icons in the same order as skillGroups. */
const icons: LucideIcon[] = [MessageSquareText, Brain, Server, BarChart3];
const groups = skillGroups.map((group, i) => ({ ...group, Icon: icons[i] }));

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading
        index="04"
        label="Capabilities"
        id="skills-title"
        title="Skills"
        lede="The tools and skills I use across my projects."
      />
      <ul className="grid gap-4 sm:grid-cols-2">
        {groups.map(({ name, items, Icon }) => (
          <li
            key={name}
            className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/30"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon size={18} aria-hidden />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
            </div>
            <ul aria-label={name} className="mt-5 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Skills;

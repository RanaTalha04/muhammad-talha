import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/skills";

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading id="skills-title" title="Skills" lede="The tools and skills I use across my projects." />
      <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
        {skillGroups.map(({ name, items }) => (
          <div key={name}>
            <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
            <ul aria-label={name} className="mt-4 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;

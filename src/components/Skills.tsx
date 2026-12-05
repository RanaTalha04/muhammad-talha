import SectionHeading from "@/components/SectionHeading";

interface SkillGroup {
  name: string;
  items: string[];
}

const core: SkillGroup[] = [
  { name: "Languages", items: ["Python", "SQL"] },
  {
    name: "ML & deep learning",
    items: ["Scikit-learn", "PyTorch", "Transformers", "Hugging Face", "DistilBERT"],
  },
  { name: "NLP & retrieval", items: ["NLP", "NLTK", "LangChain", "RAG", "FAISS", "ChromaDB"] },
];

const supporting: SkillGroup[] = [
  { name: "Backend & APIs", items: ["FastAPI", "REST APIs", "Pydantic", "PostgreSQL"] },
  { name: "Data", items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"] },
  { name: "Tools", items: ["Git", "Docker", "Linux", "VS Code", "Jira"] },
  { name: "Other languages", items: ["C/C++", "HTML", "CSS"] },
];

const SkillTable = ({ caption, groups }: { caption: string; groups: SkillGroup[] }) => (
  <div>
    <h3 className="label mb-4">{caption}</h3>
    <dl className="border-t border-border">
      {groups.map((group) => (
        <div key={group.name} className="grid gap-2 border-b border-border py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt className="text-sm text-muted-foreground sm:pt-0.5">{group.name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-base">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading
        index="04"
        label="Capabilities"
        id="skills-title"
        title="Tools behind the work."
        lede="Core skills I use on most projects, and the supporting tools around them."
      />
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <SkillTable caption="Core" groups={core} />
        <SkillTable caption="Supporting" groups={supporting} />
      </div>
    </div>
  </section>
);

export default Skills;

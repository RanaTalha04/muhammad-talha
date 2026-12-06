import { BarChart3, Brain, Code2, MessageSquareText, Server, Users, Wrench, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

interface SkillCategory {
  name: string;
  icon: LucideIcon;
  items: string[];
}

const categories: SkillCategory[] = [
  {
    name: "Machine Learning & AI",
    icon: Brain,
    items: ["Scikit-learn", "PyTorch", "Transformers", "Hugging Face", "DistilBERT", "Model evaluation"],
  },
  { name: "NLP & Retrieval", icon: MessageSquareText, items: ["NLP", "NLTK", "LangChain", "RAG", "FAISS", "ChromaDB"] },
  { name: "Programming Languages", icon: Code2, items: ["Python", "SQL", "C/C++", "HTML", "CSS"] },
  { name: "Backend & APIs", icon: Server, items: ["FastAPI", "REST APIs", "Pydantic", "PostgreSQL"] },
  { name: "Data Science", icon: BarChart3, items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"] },
  { name: "Tools & DevOps", icon: Wrench, items: ["Git", "Docker", "Linux", "VS Code", "Jira"] },
  {
    name: "Soft Skills",
    icon: Users,
    items: ["Problem solving", "Team collaboration", "Communication", "Continuous learning"],
  },
];

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="border-t border-border py-24 md:py-32">
    <div className="shell">
      <SectionHeading
        index="04"
        label="Capabilities"
        id="skills-title"
        title="Tools behind the work."
        lede="The tools and skills I use across my projects."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ name, icon: Icon, items }) => (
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

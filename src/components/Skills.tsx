import { Code, Database, Wrench, Brain, Server, Search } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Language",
      icon: Code,
      color: "data-primary",
      skills: ["Python", "SQL", "C/C++", "HTML", "CSS"]
    },
    {
      title: "AI & ML Framework",
      icon: Brain,
      color: "data-ml",
      skills: ["Scikit-learn", "PyTorch", "Transformers", "NLP", "LangChain", "Hugging Face", "NLTK", "DistilBert"]
    },
    {
      title: "Vector DB & Search",
      icon: Search,
      color: "data-accent", // Reused accent color variable for visual variety
      skills: ["FAISS", "ChromaDB", "RAG"]
    },
    {
      title: "Backend & APIs",
      icon: Server,
      color: "data-secondary",
      skills: ["FastAPI", "REST APIs", "Pydantic"]
    },
    {
      title: "Data Processing",
      icon: Database,
      color: "data-secondary", 
      skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"]
    },
    {
      title: "DevOps & Tools",
      icon: Wrench,
      color: "data-tertiary",
      skills: ["Git", "Docker", "Linux", "VS Code", "PostgreSQL", "Jira"]
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto"> {/* Increased max-w to handle 6 columns cleanly */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Technical <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A toolkit for data science, machine learning, and software development
            </p>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mt-6"></div>
          </div>

          {/* Skills Grid: Optimized for 6 columns */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={index}
                  className="group bg-gradient-card p-6 rounded-2xl shadow-card border border-border hover:shadow-glow hover:scale-105 transition-all duration-500 relative flex flex-col justify-between"
                >
                  <div>
                    {/* Category Header */}
                    <div className="text-center mb-6">
                      <div className={`w-14 h-14 bg-gradient-to-br from-${category.color}/20 to-${category.color}/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent size={28} className={`text-${category.color}`} />
                      </div>
                      <h3 className="text-sm font-bold text-foreground leading-tight">{category.title}</h3>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-3">
                      {category.skills.map((skill, skillIndex) => (
                        <div 
                          key={skillIndex}
                          className="flex items-center space-x-2 group/skill"
                        >
                          <div
                            style={{ backgroundColor: `hsl(var(--${category.color}))` }}
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0 group-hover/skill:scale-125 transition-transform duration-200"
                          ></div>
                          <span className="text-xs text-muted-foreground group-hover/skill:text-foreground transition-colors duration-200 break-words">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-${category.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`}></div>
                </div>
              );
            })}
          </div>

          {/* Skills Stats (Updated numbers based on resume) */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center bg-gradient-card p-6 rounded-xl border border-border">
              <div className="text-3xl font-bold text-data-primary mb-2">5</div>
              <div className="text-sm text-muted-foreground">Programming Languages</div>
            </div>
            <div className="text-center bg-gradient-card p-6 rounded-xl border border-border">
              <div className="text-3xl font-bold text-data-ml mb-2">10+</div>
              <div className="text-sm text-muted-foreground">ML & AI Tools</div>
            </div>
            <div className="text-center bg-gradient-card p-6 rounded-xl border border-border">
              <div className="text-3xl font-bold text-data-accent mb-2">8</div>
              <div className="text-sm text-muted-foreground">Major Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

/**
 * Skills, limited to tools used in a project on this site (plus Google ADK,
 * from the DevFest workshop). At most four groups.
 * TODO(placeholder): add "OpenCV" / "Computer Vision" once a project on the site uses them.
 */
export const skillGroups = [
  {
    name: "GenAI and NLP",
    items: ["LangChain", "RAG", "ChromaDB", "Ollama", "Groq", "Google ADK", "Transformers", "DistilBERT", "M2M100", "Urdu NLP", "NLTK"],
  },
  { name: "Machine learning", items: ["Scikit-learn", "PyTorch", "Model evaluation"] },
  { name: "Backend and deployment", items: ["FastAPI", "REST APIs", "Pydantic", "PostgreSQL", "Docker"] },
  { name: "Data and languages", items: ["Python", "SQL", "Pandas", "NumPy", "Seaborn", "HTML", "CSS", "JavaScript"] },
] as const;

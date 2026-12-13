/** Plain-text profile copy, shared by the agent-facing Markdown/HTML and the JSON-LD. */
export const profile = {
  summary:
    "AI Engineer and Computer Science graduate (UET Lahore, 2026) building machine learning pipelines, NLP systems for Urdu and English, RAG applications, and FastAPI services with Python.",
  bio: [
    "I'm Muhammad Talha. I finished my BS in Computer Science at UET Lahore in 2026, and I'm now working at UBL while I look for my first AI engineering job.",
    "I got into machine learning through university coursework and kept going with my own projects. Most of them are in NLP, partly because there isn't much tooling for Urdu, so there's always something to build.",
    "Where I want to go next is where AI meets the physical world. Outside of work I've been reading about and experimenting with robotics, electronics, and computer vision, and I'm curious about AI agents that can use tools and act on their own. At DevFest 2026 in Lahore, I attended a workshop on building agents with Google's Agent Development Kit (ADK).",
  ],
  knowsAbout: ["Machine Learning", "NLP", "RAG", "Generative AI", "FastAPI", "Python"],
};

export const focusAreas = [
  {
    title: "Machine learning",
    description: "Classifiers and regressors in Scikit-learn, like a heart disease model I tuned to 87% accuracy.",
  },
  {
    title: "NLP",
    description: "Sentiment analysis and translation on 160K+ Pakistani drama subtitles in Urdu and English.",
  },
  {
    title: "Generative AI",
    description: "RAG with LangChain and ChromaDB, and assistants running on local models through Ollama.",
  },
  {
    title: "Deployment",
    description: "FastAPI services packaged with Docker, and a live app on Render.",
  },
];

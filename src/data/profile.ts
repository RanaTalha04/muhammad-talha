/** Plain-text profile copy, shared by the page, the agent-facing Markdown and the JSON-LD. */
export const profile = {
  /** Hero intro line. */
  intro:
    "I'm an AI engineer from Lahore. I build RAG apps, Urdu and English NLP models, and assistants that run on local LLMs. I graduated in CS from UET Lahore in 2026.",
  summary:
    "AI engineer from Lahore building RAG apps, Urdu and English NLP models, and assistants that run on local LLMs. BS Computer Science, UET Lahore, 2026.",
  bio: [
    "I'm Muhammad Talha. I finished my BS in Computer Science at UET Lahore in 2026. Right now I work at UBL in customer service while I look for my first AI engineering job.",
    "The bank job taught me something useful. A lot of support work is answering the same questions again and again. That's the idea behind two of my projects: Lecture Chat, which answers questions from documents, and the AI Support Draft Agent, which writes reply drafts that a person checks before sending.",
    "Most of my projects are in NLP, partly because Urdu doesn't have much good tooling, so there's always something to build.",
    "What I want to do next is AI that works in the physical world: computer vision, robotics, and agents that can use tools on their own. I went to the Google ADK workshop at DevFest Lahore 2026. I'm still early with most of this, but it's what I keep coming back to.",
  ],
  knowsAbout: ["Machine Learning", "NLP", "Urdu NLP", "RAG", "Computer Vision"],
};

/** The three cards under the hero intro. */
export const focusAreas = [
  { title: "Generative AI", detail: "RAG apps and agents, on cloud or local models" },
  { title: "NLP", detail: "Urdu and English sentiment models, trained on 160K+ drama subtitles" },
  { title: "Deployment", detail: "FastAPI services in Docker" },
];

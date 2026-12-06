export type ProjectStatus = "completed" | "working";

export interface Project {
  slug: string;
  title: string;
  /** Repository or live demo. */
  url?: string;
  /** Label for `url`; defaults to "GitHub". */
  linkLabel?: string;
  /** Short caveat shown with the link, e.g. slow free hosting. */
  linkNote?: string;
  platform: string;
  role: string;
  tools: string[];
  /** One or two sentences shown on cards. */
  description: string;
  longDescription?: string;
  highlights?: string[];
  status: ProjectStatus;
  featured?: boolean;
  /** Cover image for cards; a generated placeholder is shown when unset. */
  image?: string;
  /** Optional real screenshots, shown on the detail page. */
  screenshots?: string[];
}

export const projects: Project[] = [
  {
    slug: "lecture-chat",
    title: "Lecture Chat",
    url: "https://lecture-chat.onrender.com/",
    linkLabel: "Live app",
    linkNote: "Free hosting, so the first load can take up to a minute.",
    platform: "RAG Application",
    role: "AI Engineer",
    tools: ["Python", "FastAPI", "LangChain", "ChromaDB", "PyMuPDF", "Groq", "HTML", "CSS", "JavaScript"],
    description:
      "A lightweight PDF-based RAG application for querying lecture notes and study materials with semantic search.",
    longDescription:
      "Built and deployed a PDF-based retrieval-augmented generation application for querying lecture notes and study materials. The system ingests PDFs, chunks their text, creates embeddings, and uses ChromaDB for vector similarity search with source file and page metadata for grounded retrieval. A FastAPI backend provides PDF upload, indexing, retrieval, and chat endpoints, while Groq generates context-grounded answers.",
    highlights: [
      "PDF ingestion and text chunking with PyMuPDF",
      "Semantic search with LangChain embeddings and ChromaDB",
      "Source file and page metadata for grounded retrieval",
      "FastAPI endpoints for upload, indexing, retrieval, and chat",
      "Deployed live at lecture-chat.onrender.com",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "sentiment-analysis-pakistani-dramas",
    title: "Sentiment Analysis on Pakistani Drama Subtitles",
    url: "https://github.com/RanaTalha04/Bilingual-Sentiment-Analysis-Urdu-English",
    platform: "NLP",
    role: "Data Scientist",
    tools: ["Python", "NLP", "Transformers", "DistilBERT", "M2M100", "Pandas", "NumPy"],
    description:
      "English and Urdu sentiment models trained on 160K+ Pakistani drama subtitles, reaching 81% and 80% accuracy.",
    longDescription:
      "Built multilingual sentiment analysis models on 160K+ Pakistani drama subtitles. Labeled 73K+ English and Urdu sentences using DistilBERT and M2M100, achieving 81% accuracy for English and 80% for Urdu.",
    highlights: [
      "160K+ subtitles processed",
      "81% accuracy (English), 80% (Urdu)",
      "Pipeline combining DistilBERT + M2M100",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "next-gen-ai-desktop-assistant",
    title: "Next-Gen AI Desktop Assistant",
    url: "https://github.com/RanaTalha04/GemServe",
    platform: "AI & Desktop",
    role: "UI & Task Management",
    tools: ["Python", "Ollama", "Gemma 3", "ChromaDB", "PySide6", "WhisperFlow", "NLTK"],
    description:
      "An offline AI desktop assistant that takes voice and text commands, runs on local LLMs, and remembers context across conversations.",
    longDescription:
      "My final year project: an offline AI desktop assistant that supports voice and text interactions using local LLMs. It handles modular task execution, file management, application and system control, and conversational workflows. Long-term memory stored in ChromaDB makes conversations context-aware while keeping user data on the machine.",
    highlights: [
      "Voice and text interaction powered by local LLMs through Ollama",
      "Modular task execution, file management, and application and system control",
      "Conversational workflows with long-term memory in ChromaDB",
      "Runs offline, so user data stays private on the device",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "customer-service-draft-agent-with-approval-gate",
    title: "AI Support Draft Agent",
    url: "https://github.com/RanaTalha04/Customer-Service-Draft-Agent-with-Approval-Gate",
    platform: "Generative AI",
    role: "AI Engineer",
    tools: ["Python", "Ollama", "Llama 3.2", "Structured Output", "CLI"],
    description:
      "A CLI prototype for customer support that drafts replies with a local LLM and requires human approval before anything is sent.",
    longDescription:
      "An interactive CLI prototype demonstrating a safe, draft-first automated workflow for customer support. The agent takes a buyer message and order context, classifies the issue, and uses a local LLM through Ollama to draft a professional reply. A strict human approval gate lets a person review, accept, or reject each draft before it is treated as sent.",
    highlights: [
      "Modular classification logic that categorises incoming buyer issues",
      "Context-aware professional draft replies from a local LLM",
      "Strict human approval gate to review, accept, or reject each draft",
      "Draft-first design so nothing is sent automatically",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "clinical-risk-classification",
    title: "Clinical Risk Classification System",
    url: "https://github.com/RanaTalha04/Clinical-Risk-Classification-System",
    platform: "Machine Learning",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "Pandas", "NumPy", "Seaborn"],
    description:
      "A supervised learning pipeline that classifies cardiovascular risk from clinical features such as age, cholesterol, and blood pressure.",
    longDescription:
      "Developed a supervised learning pipeline to classify cardiovascular risk using clinical features such as age, cholesterol, and blood pressure. Implemented data preprocessing, feature scaling, and model evaluation using Logistic Regression, Random Forest, and SVM, with ensemble methods showing the strongest overall performance through cross-validation.",
    highlights: [
      "Data preprocessing and feature scaling pipeline",
      "Compared Logistic Regression, Random Forest, and SVM",
      "Ensemble methods delivered strongest cross-validated performance",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "student-performance-predictor",
    title: "Student Performance Predictor",
    url: "https://github.com/RanaTalha04/student-performance-predictor",
    platform: "Machine Learning",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "Pydantic"],
    description:
      "Predicts a student's final grade from demographic, social, and school-related features, with a training pipeline and a FastAPI service for real-time inference.",
    longDescription:
      "A machine learning system that predicts student academic performance (final grade) from demographic, social, and school-related features. The project includes a full training pipeline and a FastAPI service for real-time inference. Built with Python, Pandas, Scikit-Learn.",
    highlights: [
      "Preprocess and transform input features",
      "Train and evaluate a regression model for final grade estimation",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "insurance-premium-predictor",
    title: "Insurance Premium Category Predictor",
    url: "https://github.com/RanaTalha04/Insurance_premium_category_predictor",
    platform: "FastAPI & ML",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "Pydantic"],
    description: "End-to-end ML inference service deployed with FastAPI and Docker.",
    longDescription:
      "Designed an end-to-end ML inference pipeline to predict insurance premium categories. Deployed the trained Random Forest model using FastAPI, containerized the service with Docker, and published the image to Docker Hub.",
    highlights: [
      "Random Forest model served via FastAPI",
      "Containerized with Docker, published to Docker Hub",
      "Validated request/response schemas with Pydantic",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "task-management-application",
    title: "Task Management Application",
    url: "https://github.com/RanaTalha04/Task-Management-Application",
    platform: "Backend",
    role: "Backend Engineer",
    tools: ["FastAPI", "Python", "JWT", "PostgreSQL"],
    description: "A backend-only task management REST API built with FastAPI, with user authentication.",
    longDescription:
      "This application provides a RESTful API for managing tasks. Users can create, read, update, and delete tasks. It includes features like user authentication.",
    highlights: [
      "User registration and authentication",
      "User login using tokens",
      "Create, read, update, and delete tasks",
      "API documentation with Swagger UI",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "urdu-english-translation",
    title: "Urdu-to-English Machine Translation",
    url: "https://github.com/RanaTalha04/Urdu-English-NLP-Translation",
    platform: "NLP",
    role: "NLP Engineer",
    tools: ["M2M100", "Python", "PyTorch", "Kaggle"],
    description: "Translation pipeline using Facebook's M2M100 on 160K+ subtitles.",
    longDescription:
      "Implemented a translation pipeline using Facebook's M2M100 on 160K+ subtitles, achieving a BLEU score of 57 for high-quality translations.",
    highlights: [
      "BLEU score of 57",
      "Fine-tuned M2M100 on subtitle corpus",
      "Trained on a Kaggle GPU runtime",
    ],
    status: "completed",
    featured: false,
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const statusLabel = (status: ProjectStatus) => (status === "working" ? "In progress" : "Completed");

import lectureChat from "@/assets/lecture-chat.webp";
import sentimentImg from "@/assets/Sentimental-analysis.webp";
import fypImg from "@/assets/FYP.webp";
import aiSupportImg from "@/assets/AI-support.webp";
import clinicalImg from "@/assets/Clinical.webp";
import studentImg from "@/assets/Student.webp";
import insuranceImg from "@/assets/Insurance.webp";
import taskImg from "@/assets/Task-Management.webp";
import translationImg from "@/assets/Urdu-English-Translation.webp";
import statupImg from "@/assets/Statup.webp";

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
  /** "other" lists the project under "Other projects" (non-AI work). Default "ai". */
  category?: "ai" | "other";
  /** Cover image for cards; a generated placeholder is shown when unset. */
  image?: string;
  /**
   * Real GIF or screenshot of the app running, shown on cards instead of `image`.
   * TODO(placeholder): add yours, e.g. preview: "/previews/lecture-chat.gif" (file in public/previews/).
   */
  preview?: string;
  /** Optional real screenshots, shown on the detail page. */
  screenshots?: string[];
  /** Why I built it, one or two sentences. Copied from longDescription, never new claims. */
  problem?: string;
  /** "How it works" steps, drawn as a flow diagram. */
  diagram?: string[];
  /** Measured results, each with its number. */
  results?: string[];
  /** Short demo: a GIF/screenshot or a video under /public. Shown above the project link. */
  demo?: { kind: "image" | "video"; src: string; poster?: string; alt?: string };
  /** What I learned, 2–3 points. Only Talha can write these. */
  learned?: string[];
  /** What I'd do next, taken from the "Future improvements" list in the project's README. */
  next?: string[];
  /** Specific hints for missing sections, shown as dev-only TODO notes. */
  placeholders?: Partial<Record<"problem" | "results" | "demo" | "learned", string>>;
}

export const projects: Project[] = [
  {
    slug: "lecture-chat",
    image: lectureChat,
    title: "Lecture Chat",
    url: "https://lecture-chat.onrender.com/",
    linkLabel: "Live app",
    linkNote: "Free hosting, so the first load can take up to a minute.",
    platform: "RAG Application",
    role: "AI Engineer",
    tools: ["Python", "FastAPI", "LangChain", "ChromaDB", "PyMuPDF", "Groq", "HTML", "CSS", "JavaScript"],
    description:
      "Upload lecture PDFs and ask questions about them. Answers come with the file and page they were taken from.",
    longDescription:
      "I built Lecture Chat because searching through long lecture PDFs before exams was slow. You upload your notes, and the app splits them into passages, embeds them, and stores them in ChromaDB along with the file name and page number. When you ask a question, it pulls the most relevant passages and Groq writes an answer from them, citing the pages it used so you can check the source. The backend is FastAPI, with separate endpoints for upload, indexing, retrieval, and chat, and the app is deployed on Render.",
    highlights: [
      "PDF text extraction and chunking with PyMuPDF",
      "Semantic search using LangChain embeddings and ChromaDB",
      "Every answer cites its source file and page",
      "FastAPI endpoints for upload, indexing, retrieval, and chat",
      "Deployed live on Render",
    ],
    problem: "I built Lecture Chat because searching through long lecture PDFs before exams was slow.",
    diagram: [
      "PDF upload",
      "PyMuPDF chunking",
      "Embeddings",
      "ChromaDB",
      "Retrieve top passages",
      "Groq LLM",
      "Answer with file + page",
    ],
    demo: {
      kind: "image",
      src: "/demos/lecture-chat.webp",
      alt: "Lecture Chat answering a question about a deep learning textbook, with four cited sources and their page numbers",
    },
    next: [
      "Support file types beyond PDF",
      "Stream answers and remember the conversation for follow-up questions",
      "Keep uploaded documents in persistent cloud storage",
    ],
    placeholders: {
      results: "e.g. how many test questions, % answered with the correct page",
      demo: "a GIF of asking a question would show more than the screenshot",
    },
    status: "completed",
    featured: true,
  },
  {
    slug: "sentiment-analysis-pakistani-dramas",
    image: sentimentImg,
    title: "Sentiment Analysis on Pakistani Drama Subtitles",
    url: "https://github.com/RanaTalha04/Bilingual-Sentiment-Analysis-Urdu-English",
    platform: "NLP",
    role: "Data Scientist",
    tools: ["Python", "NLP", "Transformers", "DistilBERT", "M2M100", "Scikit-learn", "NLTK", "Pandas", "NumPy"],
    description:
      "Sentiment models for English and Urdu, trained on 160K+ Pakistani drama subtitles. 81% accuracy in English, 80% in Urdu.",
    longDescription:
      "Most sentiment datasets are English-only, so I built one from Pakistani drama subtitles. I collected over 160K subtitle lines, then used DistilBERT and M2M100 translation to label more than 73K sentences in both English and Urdu. The models trained on this data reach 81% accuracy on English and 80% on Urdu.",
    highlights: [
      "Dataset built from 160K+ drama subtitles",
      "73K+ English and Urdu sentences labelled with DistilBERT and M2M100",
      "81% accuracy on English, 80% on Urdu",
    ],
    problem: "Most sentiment datasets are English-only, so I built one from Pakistani drama subtitles.",
    diagram: [
      "160K+ drama subtitle lines",
      "M2M100 translation",
      "DistilBERT labelling",
      "73K+ English and Urdu sentences",
      "TF-IDF + Logistic Regression",
    ],
    results: ["81% accuracy on English", "80% accuracy on Urdu", "Model: TF-IDF + Logistic Regression"],
    placeholders: { results: "baseline accuracy and F1-score (the notebook prints a classification report)" },
    status: "completed",
    featured: true,
  },
  {
    slug: "customer-service-draft-agent-with-approval-gate",
    image: aiSupportImg,
    title: "AI Support Draft Agent",
    url: "https://github.com/RanaTalha04/Customer-Service-Draft-Agent-with-Approval-Gate",
    platform: "Generative AI",
    role: "AI Engineer",
    tools: ["Python", "Ollama", "Llama 3.2", "Structured Output", "CLI"],
    description:
      "A support agent that drafts replies to customers with a local LLM. A person has to approve every draft before it counts as sent.",
    longDescription:
      "Letting an AI reply to customers on its own is risky, so this prototype keeps a human in the loop. The agent reads a buyer's message and the order details, works out what kind of issue it is, and drafts a reply with Llama 3.2 running locally through Ollama. A person then reviews each draft and accepts or rejects it. Nothing is sent automatically. It runs as an interactive command-line tool.",
    highlights: [
      "Sorts incoming messages by issue type",
      "Drafts replies using the order context",
      "Every draft needs human approval",
      "Runs locally with Llama 3.2 through Ollama",
    ],
    problem: "Letting an AI reply to customers on its own is risky, so this prototype keeps a human in the loop.",
    diagram: [
      "Buyer message + order details",
      "Classify issue type",
      "Llama 3.2 drafts a reply (Ollama)",
      "Person accepts or rejects",
      "Nothing is sent automatically",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "next-gen-ai-desktop-assistant",
    image: fypImg,
    title: "Next-Gen AI Desktop Assistant",
    url: "https://github.com/RanaTalha04/GemServe",
    platform: "AI & Desktop",
    role: "UI & Task Management",
    tools: ["Python", "Ollama", "Gemma 3", "ChromaDB", "PySide6", "WhisperFlow", "NLTK"],
    description:
      "My final year project: a desktop assistant you can talk or type to. It runs on local LLMs, works offline, and remembers past conversations.",
    longDescription:
      "GemServe is the desktop assistant my team and I built for our final year project. You can speak or type to it, and it can manage files, open and control applications, and carry out multi-step tasks. It runs Gemma 3 locally through Ollama, so nothing leaves your machine, and it stores long-term memory in ChromaDB so it can refer back to earlier conversations. I worked on the PySide6 interface and the task management logic.",
    highlights: [
      "Voice and text input, running on local LLMs through Ollama",
      "File management, app control, and multi-step tasks",
      "Long-term memory in ChromaDB",
      "Fully offline, so user data stays on the device",
    ],
    diagram: [
      "Voice or text input",
      "Gemma 3 through Ollama",
      "Long-term memory in ChromaDB",
      "Files, apps and multi-step tasks",
    ],
    status: "completed",
    featured: true,
  },
  {
    slug: "clinical-risk-classification",
    image: clinicalImg,
    title: "Clinical Risk Classification System",
    url: "https://github.com/RanaTalha04/Clinical-Risk-Classification-System",
    platform: "Machine Learning",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "Pandas", "NumPy", "Seaborn"],
    description:
      "Predicts heart disease risk from clinical data such as age, cholesterol, and blood pressure. Logistic Regression scored best of five models, at 87% accuracy.",
    longDescription:
      "The goal is to help with early diagnosis of heart disease by predicting risk from patient data. This supervised learning pipeline uses the UCI Heart Disease dataset, with features like age, cholesterol, and blood pressure. I cleaned and scaled the data, then trained and compared five models: Logistic Regression (87% accuracy, 0.88 F1), KNN (86%, 0.88), SVM (85%, 0.87), Naive Bayes (85%, 0.86), and Decision Tree (79%, 0.81).",
    highlights: [
      "Preprocessing and feature scaling pipeline",
      "Compared Logistic Regression, KNN, SVM, Naive Bayes, and Decision Tree",
      "Logistic Regression scored best: 87% accuracy, 0.88 F1-score",
    ],
    problem: "The goal is to help with early diagnosis of heart disease by predicting risk from patient data.",
    diagram: [
      "UCI Heart Disease data",
      "Cleaning and scaling",
      "Train and compare 5 classifiers",
      "Logistic Regression (best)",
      "Risk prediction",
    ],
    results: [
      "Logistic Regression: 87% accuracy, 0.88 F1",
      "KNN: 86% accuracy, 0.88 F1",
      "SVM: 85% accuracy, 0.87 F1",
      "Naive Bayes: 85% accuracy, 0.86 F1",
      "Decision Tree: 79% accuracy, 0.81 F1",
    ],
    next: [
      "Try deep learning models for better accuracy",
      "Store patient predictions in a database",
      "Add health insights and charts to the UI",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "student-performance-predictor",
    image: studentImg,
    title: "Student Performance Predictor",
    url: "https://github.com/RanaTalha04/student-performance-predictor",
    platform: "Machine Learning",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "Pydantic"],
    description:
      "Predicts a student's final grade from their background and school data, with a FastAPI service that returns predictions in real time.",
    longDescription:
      "This project predicts a student's final grade from demographic, social, and school-related features. It has two parts: a training pipeline that prepares the data and trains a regression model, and a FastAPI service that takes a student's details and returns a predicted grade. Inputs are validated with Pydantic and the service is containerised with Docker.",
    highlights: [
      "Feature preprocessing and transformation pipeline",
      "Regression model trained and evaluated to estimate final grades",
      "FastAPI service for real-time predictions",
    ],
    diagram: [
      "Student details",
      "Preprocessing pipeline",
      "Regression model",
      "FastAPI + Pydantic",
      "Predicted grade",
    ],
    next: [
      "Add cross-validation and compare more models, like Random Forest and XGBoost",
      "Track experiments with MLflow instead of overwriting one model file",
      "Run tests and linting on every push with GitHub Actions",
    ],
    status: "completed",
    featured: false,
  },
  {
    slug: "insurance-premium-predictor",
    image: insuranceImg,
    title: "Insurance Premium Category Predictor",
    url: "https://github.com/RanaTalha04/Insurance_premium_category_predictor",
    platform: "FastAPI & ML",
    role: "ML Engineer",
    tools: ["Python", "Scikit-learn", "FastAPI", "Docker", "Pydantic"],
    description:
      "Predicts which insurance premium category a person falls into, served through a FastAPI API and packaged with Docker.",
    longDescription:
      "I built this to practise taking a model all the way to deployment. A Random Forest model predicts a person's insurance premium category. It is served through a FastAPI endpoint, with requests and responses validated by Pydantic. I containerised the service with Docker and published the image to Docker Hub, so anyone can run it with one command.",
    highlights: [
      "Random Forest model served through FastAPI",
      "Request and response validation with Pydantic",
      "Docker image published on Docker Hub",
    ],
    problem: "I built this to practise taking a model all the way to deployment.",
    diagram: [
      "Request",
      "Pydantic validation",
      "Random Forest model",
      "FastAPI response",
      "Docker image on Docker Hub",
    ],
    next: ["Add a CI/CD pipeline", "Monitor the model and retrain it when performance drops"],
    status: "completed",
    featured: false,
  },
  {
    slug: "task-management-application",
    image: taskImg,
    title: "Task Management Application",
    url: "https://github.com/RanaTalha04/Task-Management-Application",
    platform: "Backend",
    role: "Backend Engineer",
    tools: ["FastAPI", "Python", "JWT", "PostgreSQL"],
    description:
      "A REST API for managing tasks, with user sign-up and token-based login. Built with FastAPI and PostgreSQL.",
    longDescription:
      "A backend-only task manager built with FastAPI. Users sign up, log in with JWT tokens, and can then create, view, update, and delete their own tasks. Data is stored in PostgreSQL, and every endpoint is documented in Swagger UI.",
    highlights: [
      "User sign-up and JWT login",
      "Create, read, update, and delete tasks",
      "PostgreSQL storage",
      "Interactive API docs with Swagger UI",
    ],
    diagram: ["Sign up / log in", "JWT token", "FastAPI CRUD endpoints", "PostgreSQL"],
    status: "completed",
    featured: false,
  },
  {
    slug: "urdu-english-translation",
    image: translationImg,
    title: "Urdu-to-English Machine Translation",
    url: "https://github.com/RanaTalha04/Urdu-English-NLP-Translation",
    platform: "NLP",
    role: "NLP Engineer",
    tools: ["M2M100", "Python", "PyTorch", "Kaggle"],
    description:
      "Fine-tuned Facebook's M2M100 to translate Urdu drama subtitles into English, reaching a BLEU score of 57.",
    longDescription:
      "I fine-tuned Facebook's M2M100 translation model on more than 160K Urdu subtitles to translate them into English. Training ran on Kaggle's free GPUs. The fine-tuned model reached a BLEU score of 57 on this data. This translation step also fed into my bilingual sentiment analysis project.",
    highlights: ["Fine-tuned M2M100 on 160K+ subtitles", "BLEU score of 57", "Trained on a Kaggle GPU"],
    diagram: ["160K+ Urdu subtitles", "Fine-tune M2M100 on a Kaggle GPU", "English translation"],
    results: ["BLEU score of 57"],
    status: "completed",
    featured: false,
  },
  {
    slug: "statup",
    image: statupImg,
    title: "Statup: RPG Fitness App",
    url: "https://statup-self.netlify.app/",
    linkLabel: "Live app",
    platform: "Mobile App",
    role: "Mobile Developer",
    tools: ["React Native", "Expo", "TypeScript", "Reanimated", "Zustand", "Jest", "Vite", "Tailwind CSS"],
    description:
      "A fitness tracker for Android and iOS that works like an RPG. Workouts earn XP, levels, and stat points, and missing a day sends you to a penalty quest.",
    longDescription:
      "I wanted a workout app that made me come back every day, so I built one that plays like a game. Each day there is a quest of push-ups, sit-ups, squats, and a run, and it gets harder as your rank goes up. Logging reps earns XP. Levelling up gives stat points to spend. Guided workouts drop items when you finish them. If you miss the daily quest, the app locks you into a 15-minute penalty workout at midnight. All of the game rules live in plain TypeScript functions with unit tests, and the app saves your progress on the phone. I also built a download page that serves the Android APK from GitHub Releases and shows its SHA-256 checksum.",
    highlights: [
      "Built with React Native and Expo for Android and iOS, released as an APK through EAS Build",
      "Game logic as plain, unit-tested TypeScript: XP curve, ranks, midnight reset, penalty, item drops",
      "Animations run on the UI thread with Reanimated 4, plus haptic feedback with expo-haptics",
      "Progress saved on the device with Zustand and AsyncStorage, plus local reminder notifications",
      "Static download page built with Vite and Tailwind, deployed on Netlify",
    ],
    demo: { kind: "video", src: "/videos/statup-demo.mp4", poster: "/videos/statup-demo-poster.jpg", alt: "Statup demo video" },
    problem: "I wanted a workout app that made me come back every day, so I built one that plays like a game.",
    diagram: ["Daily quest", "Log reps", "XP and levels", "Stat points", "Missed quest: penalty workout"],
    status: "completed",
    featured: false,
    category: "other",
  },
];

/** Featured projects, in array order. Kept to AI work. */
export const featuredProjects = projects.filter((p) => p.featured && p.category !== "other");

/** longDescription without its opening "problem" sentence, for the "How it works" text. */
export const howItWorks = (p: Project): string => {
  const text = p.longDescription ?? p.description;
  return p.problem && text.startsWith(p.problem) ? text.slice(p.problem.length).trim() : text;
};

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const statusLabel = (status: ProjectStatus) => (status === "working" ? "In progress" : "Completed");

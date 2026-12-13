import lectureChat from "@/assets/lecture-chat.png";
import sentimentImg from "@/assets/Sentimental-analysis.png";
import fypImg from "@/assets/FYP.png";
import aiSupportImg from "@/assets/AI-support.png";
import clinicalImg from "@/assets/Clinical.png";
import studentImg from "@/assets/Student.png";
import insuranceImg from "@/assets/Insurance.png";
import taskImg from "@/assets/Task-Management.png";
import translationImg from "@/assets/Urdu-English-Translation.png";
import statupImg from "@/assets/Statup.png";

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
  /** Optional demo video (path under /public), shown on the detail page. */
  video?: { src: string; poster?: string };
}

export const projects: Project[] = [
  {
    slug: "statup",
    title: "Statup",
    url: "https://statup-self.netlify.app/",
    linkLabel: "Live app",
    platform: "Mobile App",
    role: "App Developer",
    tools: ["React Native", "Expo", "Android"],
    description:
      "An RPG-style fitness app that turns push-ups, squats, and runs into experience points, with daily quests, levels, and stats.",
    longDescription:
      "Statup treats training like levelling up in a game. Every push-up, squat, and kilometre earns XP, and you put status points into stats like Strength, Agility, and Vitality as you level. Each day brings a Daily Quest to clear before the timer runs out, and missing it sends you to the Penalty Zone. Boss raids and long streaks unlock Shadows, which give passive XP bonuses. It is built with Expo, so it can be installed on Android from an APK or opened on iOS and Android through Expo Go.",
    highlights: [
      "XP, levels, and five trainable stats tied to real exercise",
      "Timed Daily Quests with a penalty for missing them",
      "Unlockable Shadows that grant passive XP bonuses",
      "Android APK download and Expo Go support for iOS",
    ],
    status: "completed",
    featured: true,
  },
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
    status: "completed",
    featured: true,
  },
  {
    slug: "statup",
    image: statupImg,
    title: "Statup: RPG Fitness App",
    url: "https://github.com/RanaTalha04/statup",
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
    video: { src: "/videos/statup-demo.mp4", poster: "/videos/statup-demo-poster.jpg" },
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
    tools: ["Python", "NLP", "Transformers", "DistilBERT", "M2M100", "Pandas", "NumPy"],
    description:
      "Sentiment models for English and Urdu, trained on 160K+ Pakistani drama subtitles. 81% accuracy in English, 80% in Urdu.",
    longDescription:
      "Most sentiment datasets are English-only, so I built one from Pakistani drama subtitles. I collected over 160K subtitle lines, then used DistilBERT and M2M100 translation to label more than 73K sentences in both English and Urdu. The models trained on this data reach 81% accuracy on English and 80% on Urdu.",
    highlights: [
      "Dataset built from 160K+ drama subtitles",
      "73K+ English and Urdu sentences labelled with DistilBERT and M2M100",
      "81% accuracy on English, 80% on Urdu",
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
      "Predicts cardiovascular risk from clinical data such as age, cholesterol, and blood pressure, comparing several classifiers.",
    longDescription:
      "A supervised learning pipeline that classifies patients by cardiovascular risk using features like age, cholesterol, and blood pressure. I cleaned and scaled the data, then trained and compared Logistic Regression, Random Forest, and SVM models. Using cross-validation, the ensemble methods performed best overall.",
    highlights: [
      "Preprocessing and feature scaling pipeline",
      "Compared Logistic Regression, Random Forest, and SVM",
      "Ensemble methods scored best under cross-validation",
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
    status: "completed",
    featured: false,
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const statusLabel = (status: ProjectStatus) => (status === "working" ? "In progress" : "Completed");

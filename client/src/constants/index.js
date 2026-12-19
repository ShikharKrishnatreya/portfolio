// Built-in copy of the portfolio content. The site shows this instantly, then swaps in
// the live content from the API (which you edit in Settings). It is also what visitors
// see if the API is asleep or unreachable.

const g = (a, b) => `linear-gradient(135deg,${a},${b})`;

export const FALLBACK = {
  profile: {
    name: "Shikhar Shukla",
    title: "AI/ML Engineer · B.Tech CSE (AI & ML) @ Bennett University",
    location: "Greater Noida, India",
    bio: "B.Tech CSE (AI & ML) student at Bennett University working on AI-powered applications, RAG systems, computer vision and autonomous drones. Published researcher in multimodal AI and neuro-symbolic reasoning.",
    email: "shukla.shikhar651@gmail.com",
    github: "https://github.com/ShikharKrishnatreya",
    linkedin: "https://www.linkedin.com/in/shikharshukla951",
    photo: { url: "" },
    resume: { url: "" },
  },
  projects: [
    {
      _id: "f1", name: "AI Meeting & Lecture Assistant", status: "done", icon: "mic", gradient: g("#0f6cbd", "#56c1ff"),
      description: "End-to-end pipeline for meeting and lecture recordings: Whisper transcription, translation, a custom encoder–decoder Transformer trained from scratch for Hindi summarization, and RAG question answering over transcripts with LangChain and ChromaDB.",
      tech: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "Mistral", "Whisper", "HuggingFace"],
    },
    {
      _id: "f2", name: "Customer Churn Prediction & Retention Analytics", status: "done", icon: "chart", gradient: g("#107c41", "#7fe0a6"),
      description: "Summer Analytics 2026, IIT Guwahati. Segmentation and churn models (Logistic Regression, Random Forest, XGBoost) that flagged 165 high-risk customers and $776K revenue at risk; SHAP surfaced the key churn drivers.",
      tech: ["Python", "XGBoost", "Scikit-Learn", "SHAP", "Power BI", "Alteryx"],
    },
    {
      _id: "f3", name: "Natural Language to SQL Assistant", status: "wip", icon: "db", gradient: g("#c43e1c", "#ffa37a"),
      description: "GenAI app that turns plain-English questions into executable SQL, with schema-aware generation using LangChain and LLMs to pick the right tables and columns.",
      tech: ["Python", "LangChain", "LLMs", "SQL", "Streamlit"],
    },
    {
      _id: "f4", name: "Autonomous Drone Mission System", status: "future", icon: "drone", gradient: g("#5c2d91", "#b77cff"),
      description: "Write-up coming soon — the autonomous drone build behind the DRONO-O-WAR 1.0 runner-up finish.",
      tech: ["Computer Vision", "Autonomous Systems"],
    },
    {
      _id: "f5", name: "IoT System — Code Slayer 2025", status: "future", icon: "chip", gradient: g("#038387", "#6fe0d6"),
      description: "Write-up coming soon — the build that won Best IoT Project at NIT Delhi.",
      tech: ["IoT"],
    },
  ].map((p) => ({ visible: true, github: "", live: "", cover: { url: "" }, ...p })),
  achievements: [
    { _id: "a1", title: "Code Slayer 2025", detail: "Best IoT Project Award · NIT Delhi", date: "Nov 2025", gradient: g("#0f6cbd", "#56c1ff") },
    { _id: "a2", title: "DRONO-O-WAR 1.0", detail: "2nd Position · Jaypee Institute of Information Technology", date: "May 2026", gradient: g("#5c2d91", "#b77cff") },
    { _id: "a3", title: "INFUTURUM 4.0", detail: "1st Position · Bennett University", date: "Apr 2026", gradient: g("#a4262c", "#ff8c6b") },
  ].map((a) => ({ photo: { url: "" }, ...a })),
  publications: [
    {
      _id: "p1", tag: "IEEE", link: "", venue: "IEEE International Conference · 2025",
      title: "Conversational Interface for Textual and Visual Data Interpretation using Customized CNN",
      summary: "Multimodal chatbot combining CNN-based visual processing with NLP pipelines; ~85% object identification accuracy.",
    },
    {
      _id: "p2", tag: "ICAiN", link: "", venue: "ICAiN · 2025",
      title: "Multi-Model Pipeline for Trait-Based Reasoning and Synthetic Memory in Neuro-Symbolic Mind Cloning Systems",
      summary: "Neuro-symbolic architecture combining memory modelling, emotional intelligence and causal reasoning; 92.1% behavioural consistency.",
    },
  ],
  skills: [
    { _id: "s1", name: "Languages", skills: ["Python", "C++", "SQL"] },
    { _id: "s2", name: "AI / ML", skills: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV"] },
    { _id: "s3", name: "Generative AI", skills: ["LangChain", "RAG", "Transformers", "Ollama"] },
    { _id: "s4", name: "Frameworks", skills: ["FastAPI", "React.js", "Node.js", "Streamlit"] },
    { _id: "s5", name: "Databases & Tools", skills: ["MySQL", "Firebase", "Git", "GitHub", "VS Code", "Jupyter", "Google Colab"] },
  ],
};

export const STATUS = { done: "Completed", wip: "In progress", future: "Coming soon" };

export const PROJECT_ICONS = ["code", "mic", "chart", "db", "drone", "chip", "brain", "eye", "globe"];

export const GRADIENTS = [
  g("#0f6cbd", "#56c1ff"), g("#107c41", "#7fe0a6"), g("#c43e1c", "#ffa37a"), g("#5c2d91", "#b77cff"),
  g("#038387", "#6fe0d6"), g("#a4262c", "#ff8c6b"), g("#8e1f84", "#ff7ae0"), g("#3b3b3b", "#8a8a8a"),
];

export const ACCENTS = ["#4cc2ff", "#ff99a4", "#6ccb5f", "#ffb900", "#c3a6ff", "#ff8c00"];

export const WALLPAPERS = {
  bloom: { label: "Bloom", base: "#061639", petals: ["#3aa0ff", "#68c3ff", "#9ad8ff"] },
  dusk: { label: "Dusk", base: "#1a0b33", petals: ["#9b4dff", "#c98bff", "#f0c4ff"] },
  forest: { label: "Forest", base: "#04231a", petals: ["#1fae6b", "#5fd8a0", "#b5f5d6"] },
  ember: { label: "Ember", base: "#2a0a05", petals: ["#ff6a3d", "#ff9c6b", "#ffd3b5"] },
};

/** Apps pinned to the taskbar, in order. Keys match windows/index.js */
export const TASKBAR_APPS = ["explorer", "edge", "terminal", "photos", "mail"];

export const START_PINS = [
  { app: "explorer", label: "Projects" },
  { app: "edge", label: "Publications" },
  { app: "terminal", label: "Terminal" },
  { app: "photos", label: "Achievements" },
  { app: "mail", label: "Contact" },
  { app: "resume", label: "Resume", icon: "pdf" },
  { link: "github", label: "GitHub", icon: "github" },
  { link: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { app: "settings", label: "Settings" },
];

export const DESKTOP_ICONS = [
  { app: "explorer", label: "Projects", icon: "explorer" },
  { app: "resume", label: "Resume.pdf", icon: "pdf" },
  { app: "photos", label: "Achievements", icon: "trophy" },
  { app: "bin", label: "Recycle Bin", icon: "bin" },
];

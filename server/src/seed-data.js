// Starting content, taken from the resume. Edit it later from Settings on the site.
export const profile = {
  key: "main",
  name: "Shikhar Shukla",
  title: "AI/ML Engineer · B.Tech CSE (AI & ML) @ Bennett University",
  location: "Greater Noida, India",
  bio: "B.Tech CSE (AI & ML) student at Bennett University working on AI-powered applications, RAG systems, computer vision and autonomous drones. Published researcher in multimodal AI and neuro-symbolic reasoning.",
  email: "shukla.shikhar651@gmail.com",
  github: "https://github.com/ShikharKrishnatreya",
  linkedin: "https://www.linkedin.com/in/shikharshukla951",
};

export const projects = [
  {
    name: "AI Meeting & Lecture Assistant",
    status: "done",
    icon: "mic",
    gradient: "linear-gradient(135deg,#0f6cbd,#56c1ff)",
    description:
      "End-to-end pipeline for meeting and lecture recordings: Whisper transcription, translation, a custom encoder–decoder Transformer trained from scratch for Hindi summarization, and RAG question answering over transcripts with LangChain and ChromaDB.",
    tech: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "Mistral", "Whisper", "HuggingFace"],
  },
  {
    name: "Customer Churn Prediction & Retention Analytics",
    status: "done",
    icon: "chart",
    gradient: "linear-gradient(135deg,#107c41,#7fe0a6)",
    description:
      "Summer Analytics 2026, IIT Guwahati. Segmentation and churn models (Logistic Regression, Random Forest, XGBoost) that flagged 165 high-risk customers and $776K revenue at risk; SHAP surfaced the key churn drivers.",
    tech: ["Python", "XGBoost", "Scikit-Learn", "SHAP", "Power BI", "Alteryx"],
  },
  {
    name: "Natural Language to SQL Assistant",
    status: "wip",
    icon: "db",
    gradient: "linear-gradient(135deg,#c43e1c,#ffa37a)",
    description:
      "GenAI app that turns plain-English questions into executable SQL, with schema-aware generation using LangChain and LLMs to pick the right tables and columns.",
    tech: ["Python", "LangChain", "LLMs", "SQL", "Streamlit"],
  },
  {
    name: "Autonomous Drone Mission System",
    status: "future",
    icon: "drone",
    gradient: "linear-gradient(135deg,#5c2d91,#b77cff)",
    description: "Write-up coming soon — the autonomous drone build behind the DRONO-O-WAR 1.0 runner-up finish.",
    tech: ["Computer Vision", "Autonomous Systems"],
  },
  {
    name: "IoT System — Code Slayer 2025",
    status: "future",
    icon: "chip",
    gradient: "linear-gradient(135deg,#038387,#6fe0d6)",
    description: "Write-up coming soon — the build that won Best IoT Project at NIT Delhi.",
    tech: ["IoT"],
  },
].map((p, order) => ({ visible: true, github: "", live: "", ...p, order }));

export const achievements = [
  { title: "Code Slayer 2025", detail: "Best IoT Project Award · NIT Delhi", date: "Nov 2025", gradient: "linear-gradient(135deg,#0f6cbd,#56c1ff)" },
  { title: "DRONO-O-WAR 1.0", detail: "2nd Position · Jaypee Institute of Information Technology", date: "May 2026", gradient: "linear-gradient(135deg,#5c2d91,#b77cff)" },
  { title: "INFUTURUM 4.0", detail: "1st Position · Bennett University", date: "Apr 2026", gradient: "linear-gradient(135deg,#a4262c,#ff8c6b)" },
].map((a, order) => ({ ...a, order }));

export const publications = [
  {
    title: "Conversational Interface for Textual and Visual Data Interpretation using Customized CNN",
    venue: "IEEE International Conference · 2025",
    summary: "Multimodal chatbot combining CNN-based visual processing with NLP pipelines; ~85% object identification accuracy.",
    tag: "IEEE",
  },
  {
    title: "Multi-Model Pipeline for Trait-Based Reasoning and Synthetic Memory in Neuro-Symbolic Mind Cloning Systems",
    venue: "ICAiN · 2025",
    summary: "Neuro-symbolic architecture combining memory modelling, emotional intelligence and causal reasoning; 92.1% behavioural consistency.",
    tag: "ICAiN",
  },
].map((p, order) => ({ link: "", ...p, order }));

export const skills = [
  { name: "Languages", skills: ["Python", "C++", "SQL"] },
  { name: "AI / ML", skills: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV"] },
  { name: "Generative AI", skills: ["LangChain", "RAG", "Transformers", "Ollama"] },
  { name: "Frameworks", skills: ["FastAPI", "React.js", "Node.js", "Streamlit"] },
  { name: "Databases & Tools", skills: ["MySQL", "Firebase", "Git", "GitHub", "VS Code", "Jupyter", "Google Colab"] },
].map((s, order) => ({ ...s, order }));

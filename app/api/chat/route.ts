// app/api/chat/route.ts — Local, rule-based bot (no external API)
// Run: npm run dev  -> POST /api/chat with {messages:[{role:'user', content:'...'}]}

export const runtime = "nodejs";

type Msg = { role: "system" | "user" | "assistant"; content: string };

const KB = {
  name: "Bhargavi Arya Siva",
  title: "AI/ML Engineer • Data Scientist • Analytics Storyteller",
  about:
    "I build production-grade ML systems (NLP, fraud/risk, predictive analytics). Master's in Statistical Data Science @ FSU (Dec 2025).",
  location: "Tallahassee, FL, USA",
  email: "bhargaviarya11@gmail.com",
  links: {
    github: "https://github.com/BhargaviArya/BhargaviArya",
    linkedin:
      "https://www.linkedin.com/in/bhargavi-arya-siva-897287169/",
    resume: "/resume.pdf",
  },
  skills: [
    "Python", "SQL", "R", "Pandas", "NumPy", "Spark",
    "Regression/GLM", "Tree Models", "Lasso/Ridge", "XGBoost",
    "NLP", "LLMs", "AWS", "GCP", "Azure", "Docker",
    "FastAPI/Flask", "Power BI", "Tableau"
  ],
  projects: [
    {
      title: "Banking Revenue Prediction",
      blurb:
        "End-to-end pipeline with EDA, VIF checks, CV; influence diagnostics (Cook’s D).",
    },
    {
      title: "Healthcare Fraud Detection",
      blurb:
        "Gradient boosting with feature engineering; monitoring + drift alerts.",
    },
    {
      title: "NLP Customer Support Copilot",
      blurb:
        "RAG assistant that reduced response time in pilots.",
    },
  ],
  experience: [
    {
      role: "Software Development Engineer (AI) — MResult Services",
      when: "2021–2023",
      bullets: [
        "Built NLP chatbots + voice interface for Indigo Airlines",
        "Deployed GenAI features (OpenAI/HF); reduced handle time by ~18% (internal)"
      ],
    },
    {
      role: "Machine Learning Engineer — Quadratic Insights",
      when: "2019–2021",
      bullets: [
        "Fraud detection for HDFC Bank; automated ETL (Airflow/Kafka)",
        "Monitoring pipelines; model drift alerts"
      ],
    },
  ],
  education: [
    {
      degree: "M.S. Statistical Data Science — Florida State University",
      when: "2024–2025",
      note:
        "Capstone: Predicting monthly revenue from banking customers (Lasso, CV, diagnostics)",
    },
  ],
};

// tiny helper
function list(items: string[], sep = ", "): string {
  return items.join(sep);
}

function replyTo(msg: string): string {
  const q = msg.toLowerCase().trim();

  // greetings
  if (/(^|\b)(hi|hello|hey|yo|howdy)\b/.test(q)) {
    return `Hi! I'm a simple local bot for ${KB.name}. Ask about skills, projects, experience, education, location, GitHub, LinkedIn, or email.`;
  }

  // contact / email
  if (/email|contact|reach|hire me|hire/.test(q)) {
    return `You can email me at **${KB.email}**. LinkedIn: ${KB.links.linkedin}`;
  }

  // location
  if (/where.*(based|live)|location|city|tallahassee/.test(q)) {
    return `${KB.name} is based in ${KB.location}.`;
  }

  // resume
  if (/resume|cv/.test(q)) {
    return `Resume: ${KB.links.resume} (place your PDF at public/resume.pdf in your portfolio).`;
  }

  // github / linkedin
  if (/github/.test(q)) return `GitHub: ${KB.links.github}`;
  if (/linkedin/.test(q)) return `LinkedIn: ${KB.links.linkedin}`;

  // skills / tech
  if (/skills?|stack|tools|tech/.test(q)) {
    return `Core skills: ${list(KB.skills)}.`;
  }

  // projects
  if (/project/.test(q)) {
    const lines = KB.projects.map(
      (p) => `• **${p.title}** — ${p.blurb}`
    );
    return `Recent projects:\n${lines.join("\n")}`;
  }

  // experience
  if (/experience|work|job|role/.test(q)) {
    const lines = KB.experience.map(
      (e) => `• **${e.role}** (${e.when}) — ${e.bullets.join("; ")}`
    );
    return `Experience:\n${lines.join("\n")}`;
  }

  // education
  if (/education|degree|college|fsu/.test(q)) {
    const lines = KB.education.map(
      (e) => `• **${e.degree}** (${e.when}) — ${e.note}`
    );
    return `Education:\n${lines.join("\n")}`;
  }

  // about / summary
  if (/about|summary|what.*do|who.*you/.test(q)) {
    return `${KB.title}. ${KB.about} Open to full-time roles in AI/ML, Data Science, or Analytics Engineering.`;
  }

  // default
  return `I'm a basic local bot (no internet). I can answer about skills, projects, experience, education, email, GitHub, LinkedIn, and location.`;
}

export async function GET() {
  return Response.json({ ok: true, local: true });
}

export async function POST(req: Request) {
  try {
    const { messages = [] } = (await req.json()) as { messages: Msg[] };
    const last = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const content = replyTo(last);
    return Response.json({ content });
  } catch (e: any) {
    return Response.json(
      { error: "Server error", details: String(e?.message ?? e) },
      { status: 500 }
    );
  }
}

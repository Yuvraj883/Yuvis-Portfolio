const projects = [
  {
    id: 20,
    title: 'Clipsy — AI Video-to-Shorts Platform',
    description: 'End-to-end AI video-to-shorts platform converting long-form videos into captioned 1080×1920 vertical clips using Whisper transcription, LLM ranking, a seven-signal highlight score, a fault-tolerant PostgreSQL job queue, multi-provider inference (Groq, Ollama, NVIDIA NIM, Claude) with heuristic fallback, human approval, AES-256-GCM encryption, and Cloudflare R2 storage.',
    techstack: 'Next.js, FastAPI, PostgreSQL, Docker, Python, Whisper, LLMs, Cloudflare R2',
    github: 'https://github.com/Yuvraj883/Clipsy',
    live: 'https://clipsy-n18n.vercel.app/'
  },
  {
    id: 8,
    coverImg: '/images/Pc-msit.png',
    title: 'PC MSIT',
    description: `Built a centralized platform for 400+ students to manage job applications, leading to a 50% faster recruitment notification cycle. Designed an RBAC-driven admin dashboard allowing TnP officials to filter 1000+ applications by custom eligibility criteria in seconds.`,
    techstack: 'MongoDB, ExpressJs, ReactJs, NodeJs, TailwindCSS',
    github: 'https://github.com/Yuvraj883/placement-cell',
    live: 'https://placement-cell-iczn.onrender.com/home'
  },
];

export default projects;

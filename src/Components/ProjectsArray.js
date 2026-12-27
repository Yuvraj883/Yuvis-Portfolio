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
  {
    id: 2,
    coverImg: '/images/Blogify.png',
    title: 'Blogify',
    description: 'Blog app dedicated to posting Javascript related blogs. Has a login/signup and token based authentication system.',
    techstack: 'MongoDB, Nodejs, ExpressJs, Ejs',
    github: 'https://github.com/Yuvraj883/Blog-app',
    live: 'https://js-world-navy.vercel.app/'
  },
  {
    id: 11,
    coverImg: '/images/cryptoTracker.jpeg',
    title: 'Crypto Tracker',
    description: 'This site lists the prices and other details of some of the most popular cryptos, also has the search functionality.',
    techstack: 'ReactJs, TailwindCSS, CoinGecko API, fetchAPI',
    github: 'https://github.com/Yuvraj883/Crypto-Tracker',
    live: 'https://yuvis-crypto-tracker.netlify.app/'
  },
  {
    id: 6,
    coverImg: '/images/whiteBoard.jpeg',
    title: 'White Board',
    description: 'It is a white board made using Canvas API, can be used for teaching students by drawing shapes and figures.',
    techstack: 'HTML, CSS, JS, Canvas API',
    github: 'https://github.com/Yuvraj883/LinkedInJsChallenge2',
    live: 'https://yuvis-whiteboard.netlify.app/'
  },
  {
    id: 19,
    coverImg: '/images/VishwaPublication.jpeg',
    title: 'Vital Vishwa Publications',
    description: 'Developed the website for Vital Vishwa Publication based on the given design.',
    techstack: 'ReactJs, React-Router-Dom, TailwindCSS',
    github: 'https://github.com/Yuvraj883/Vishwa-Publication',
    live: 'https://vitalvishwapublications.netlify.app/'
  },
  {
    id: 10,
    coverImg: '/images/Nuloyal.jpeg',
    title: 'Nuloyal',
    description: 'Design copied from figma (Large screen view only).',
    techstack: 'ReactJs, React-Router-Dom, CSS',
    github: 'https://github.com/Yuvraj883/Nuloyol',
    live: 'https://nuloyal.netlify.app/'
  },
  {
    id: 5,
    coverImg: '/images/TextToSpeech.jpeg',
    title: 'Text To Speech Convertor',
    description: 'This is a text to speech convertor made using the JS SpeechSynthesis api.',
    techstack: 'HTML, CSS, JS, SpeechSynthesis API',
    github: 'https://github.com/Yuvraj883/Text-to-Speech',
    live: 'https://convrt-txt-to-speech.netlify.app/'
  },
  {
    id: 1,
    coverImg: '/images/WebTemplate.jpeg',
    title: 'ThemeForest template clone',
    description: 'It is a practice site made using HTML, CSS, Bootstrap and Unsplash images',
    techstack: 'HTML, CSS, BootStrap',
    github: 'https://github.com/Yuvraj883/Web-Template',
    live: 'https://yuvraj883.github.io/Web-Template/'
  },
  {
    id: 9,
    coverImg: '/images/Zomarzo.png',
    title: 'Zomarzo: E-commerce platform',
    description: 'A full stack e-commerce website, having features such as add to cart, search, filter, checkout, authentication etc.',
    techstack: 'NodeJs, ExpressJs, Javascript, HTML, CSS, TailwindCSS',
    github: 'https://github.com/Yuvraj883/XArterian',
    live: 'https://zamazor-xarterian.netlify.app/'
  },
];

export default projects;

interface Screenshot {
  src: string;
  caption: string;
}

interface Project {
  src: string;
  title: string;
  description: string;
  larp: string;
  slug: string;
  githublink: string;
  website?: string;
  about: string[];
  stack: string;
  screenshots?: Screenshot[];
}

export const projects: Project[] = [
  {
    src: "/diffsense-landing.png",
    title: "DiffSense",
    description:
      "A GitHub bot that reviews your pull requests. You host it yourself.",
    larp: "A fully autonomous review organisation. Many agents, one mission, zero meetings.",
    slug: "diffsense",
    githublink: "https://github.com/ShahuKor/DiffSense",
    website: "https://diffsense-landing.vercel.app/",
    about: [
      "Open a pull request and DiffSense reads the changed files, looks up similar comments it made before, and leaves its review right on the lines. Claude does the reviewing.",
      "It also learns what your team cares about. Resolve a comment and you'll see more like it. Dismiss one and it counts for less next time. Under the hood that's just a weight on each old comment in Postgres, with pgvector finding the similar ones.",
      "Reviews take a while and GitHub doesn't like waiting for webhooks, so every review goes into a queue and runs in the background.",
      "I built it to properly understand how AI agents work: giving a model some tools and letting it go step by step.",
    ],
    stack:
      "TypeScript, Node.js, Express, Claude, OpenAI embeddings, PostgreSQL, pgvector, Prisma, Redis, BullMQ, Docker",
  },
  {
    src: "/cutthatpart-new.png",
    title: "CutThatPart",
    description:
      "Share just the good part of a YouTube video instead of the whole thing.",
    larp: "Reimagining time itself. An agentic platform for the moments that matter.",
    slug: "cutthatpart",
    githublink: "https://github.com/ShahuKor/CutThatPart",
    about: [
      'Sometimes you want to send someone 20 seconds of a video, and the options are screen recording it or typing "skip to 4:32". So I made this. Paste the link, pick a start and an end, and you get a page with only that part.',
      "The cutting is done by yt-dlp and FFmpeg. It can take a bit, so each clip goes into a queue, a worker cuts it, and the result is stored on S3.",
      "It isn't live, sadly. YouTube notices when a cloud server tries to download a video and blocks it. A VPS should get around that, but it costs more than I want to pay right now. Locally it all works.",
    ],
    stack:
      "TypeScript, Next.js, Node.js, PostgreSQL, AWS (S3, SQS, ECS), Docker, yt-dlp, FFmpeg",
    screenshots: [
      { src: "/cutthatpart-dashboard.png", caption: "Your clips" },
      {
        src: "/cutthatpart-createclip.png",
        caption: "Making a clip: paste the link, pick the times",
      },
      {
        src: "/cutthatpart-sharepage.png",
        caption: "What your friend sees when they open the link",
      },
      {
        src: "/cutthatpart-sharepage-lightmode.png",
        caption: "Same page, for light mode people",
      },
    ],
  },
  {
    src: "/prysm-homepage.png",
    title: "Prysm",
    description: "Chat with a PDF and see exactly where each answer came from.",
    larp: "We don't read documents anymore. We align with them.",
    slug: "prysm",
    githublink: "https://github.com/ShahuKor/PdfRaG",
    about: [
      "Upload a PDF and ask it things. Every answer comes with the part of the document it used, and the PDF is open right next to the chat, so you can go and check.",
      "When you upload a file it gets split into chunks, turned into embeddings and saved in Qdrant. When you ask something, it finds the closest chunks and the model answers from those.",
      "Each PDF has its own chat, and the history is still there when you come back.",
      "I built it to learn how RAG works from start to finish, not only the chat box part.",
    ],
    stack:
      "TypeScript, Next.js, Node.js, Express, LangChain, OpenAI, Qdrant, PostgreSQL, Drizzle, BullMQ, AWS S3, Clerk, Docker",
    screenshots: [
      {
        src: "/prysm-pdfchatscreen.png",
        caption: "The PDF on one side, the chat on the other",
      },
      { src: "/prysm-dashboard.png", caption: "All your PDFs" },
    ],
  },
  {
    src: "/quib-neww.png",
    title: "Quib",
    description: "Turns a long PDF into a short summary you swipe through.",
    larp: "The operating system for human knowledge, delivered one swipe at a time.",
    slug: "quib",
    githublink: "https://github.com/ShahuKor/Quib",
    about: [
      "Nobody wants to read a 40 page PDF, but we'll all happily swipe through reels. So Quib takes a PDF and gives you the summary as cards you swipe through.",
      "ChatGPT and Gemini write the summaries. The rest is what you'd need for a real product: login, file uploads, and paid plans through Stripe.",
    ],
    stack:
      "Next.js, React, Tailwind CSS, PostgreSQL, Clerk, Stripe, UploadThing, OpenAI, Gemini",
    screenshots: [
      { src: "/quib-pdfsummaryreel.png", caption: "A summary, reels style" },
      { src: "/quib-uploadpdfpage.png", caption: "Uploading a PDF" },
      { src: "/quib-dashboard.png", caption: "Dashboard" },
      { src: "/quib-stripe.png", caption: "Stripe checkout" },
    ],
  },
];

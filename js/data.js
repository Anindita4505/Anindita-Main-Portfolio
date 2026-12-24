/**
 * =========================================================================
 *  ANINDITA DAS — PORTFOLIO DATA FILE (js/data.js)
 * =========================================================================
 *  👋 Hello Anindita! This is the easiest file to edit when you want to
 *  update your personal details, projects, skills, education, certificates,
 *  or hobbies. Save the file and refresh your browser to see your changes!
 * =========================================================================
 */

const PORTFOLIO_DATA = {
  // ── 1. PERSONAL DETAILS ─────────────────────────────────────────────────
  profile: {
    name: "Anindita Das",
    monogram: "AD",
    headline: "Exploring Code. Creating Possibilities.",
    subtitle: "Computer Science Student · AI & Machine Learning Enthusiast · Aspiring Developer",
    location: "Bardhaman, West Bengal, India",
    institution: "Newton School of Technology, S-VYASA University",
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    heroIntro:
      "A curious computer science student strengthening programming fundamentals while exploring Artificial Intelligence, Machine Learning, and how software brings ideas to life.",
    email: "aninditadas4505@gmail.com",
    github: "https://github.com/Anindita4505",
    linkedin: "https://www.linkedin.com/in/anindita-das-6b6284433/",
    futureGoal: "Machine Learning Consultant or AI Engineer",
  },

  // ── 2. ABOUT SECTION ────────────────────────────────────────────────────
  about: {
    lead:
      "Hi, I'm Anindita Das — a computer science student exploring the world of Artificial Intelligence and Machine Learning.",
    paragraphs: [
      "I enjoy learning how technology works beneath the surface, experimenting with code, and gradually turning ideas into practical projects. Right now, I'm focused on strengthening my programming fundamentals while taking my first thoughtful steps into AI and machine learning.",
      "I'm from Bardhaman, West Bengal, and I'm currently pursuing my B.Tech in Computer Science and Engineering with a specialisation in Artificial Intelligence and Machine Learning at Newton School of Technology, S-VYASA University.",
      "Long term, I hope to grow into a Machine Learning Consultant or an AI Engineer — someone who understands both the foundations of technology and how to apply it to solve real, meaningful problems.",
    ],
    highlights: [
      {
        chapter: "01",
        label: "Academic Focus",
        title: "CS & AI / ML",
        detail: "Building a solid grounding in computer science fundamentals alongside Artificial Intelligence and Machine Learning concepts.",
      },
      {
        chapter: "02",
        label: "How I Learn",
        title: "Curious by Practice",
        detail: "Understanding how things actually work — from the command line and number systems to interactive browser experiments.",
      },
      {
        chapter: "03",
        label: "Looking Ahead",
        title: "ML Consultant / AI Engineer",
        detail: "Working step by step toward a career designing and advising on thoughtful, reliable AI-powered software.",
      },
    ],
  },

  // ── 3. PROJECTS SECTION ─────────────────────────────────────────────────
  // To add a new project later, copy one of the objects { ... } below,
  // paste it into the array, and update the text, tags, image, and repoUrl.
  projects: [
    {
      id: "llm-pipeline-explorer",
      chapter: "CASE 01",
      title: "LLM Pipeline Explorer",
      subtitle: "Also known as LLM Pipeliner · Interactive Browser Tool",
      repoName: "SnAI-LLM-Project",
      repoUrl: "https://github.com/Anindita4505/SnAI-LLM-Project",
      liveUrl: "https://snai-llm-project-psi.vercel.app/",
      image: "assets/images/project-llm.jpg",
      imageAlt: "Painterly twilight glass conservatory with glowing origami paper nodes connected by golden and teal threads",
      type: "AI & ML Exploration",
      summary:
        "A single-page interactive explorer that helps visualize how Large Language Models turn plain text into tokens, numbers, and 3D meaning vectors — right inside the browser.",
      tags: ["HTML", "CSS", "JavaScript", "Tokenization", "Embeddings"],
      details: {
        purpose:
          "Demystify the opening stages of an LLM pipeline by making vocabulary building, tokenization, and semantic similarity tangible and interactive.",
        problem:
          "Reading abstract diagrams about tokens and high-dimensional embeddings can feel distant when you're just beginning with AI/ML. Being able to type your own sentence and immediately see what changes builds real intuition.",
        howItWorks: [
          "Part 1 — Tokenizer: Converts training sentences to lowercase, separates punctuation, counts tokens, builds an ID-mapped vocabulary (with ID 0 reserved for [UNK]), lets you trim vocabulary size with a slider, and renders color-coded token chips.",
          "Part 2 — Embeddings in 3D: Supports spelling-based 64-dimensional trigram vectors and meaning-based embeddings using Hugging Face Transformers.js (Xenova/all-MiniLM-L6-v2 with mean pooling, served over HTTP/HTTPS).",
          "Visualization & Similarity: Projects vectors into 3D space (via Plotly), calculates cosine similarity to rank the closest sentence pairs, and lets you add a custom sentence to find its 3 closest matches.",
        ],
        learned:
          "Exploring how raw text becomes structured numerical IDs and vectors, how cosine similarity measures closeness between sentences, and how interactive browser interfaces can make AI concepts easier to understand.",
        note: "Single-page client-side web project (index.html). Meaning-based embeddings require running over HTTP/HTTPS so the browser can load the model.",
      },
      interactive: null,
    },
    {
      id: "digital-detective",
      chapter: "CASE 02",
      title: "Digital Detective",
      subtitle: "Diwali Independent Learning Assignment · 9 Missions",
      repoName: "digital-detective-8409",
      repoUrl: "https://github.com/Anindita4505/digital-detective-8409",
      image: "assets/images/project-detective.jpg",
      imageAlt: "Atmospheric dusk study desk beside a twilight window with a brass lamp, magnifying glass, and open notebook",
      type: "CS Fundamentals Assignment",
      summary:
        "A structured, mission-by-mission learning repository exploring core computer science fundamentals — from hardware and operating systems to Terminal, Python, Git, and networking.",
      tags: ["Python", "Terminal / CLI", "Git & GitHub", "CS Fundamentals", "Networking"],
      details: {
        purpose:
          "Document hands-on learning across nine progressive missions (Mission 0 to Mission 8), connecting classroom computer science concepts with practical command-line and version-control activities.",
        problem:
          "Early CS students often encounter hardware, operating systems, number bases, Git, and networking separately. Organising each topic into an investigative mission with proof screenshots creates a cohesive foundation.",
        howItWorks: [
          "Missions 0–3: Repository setup, computer systems (IPOS cycle, hardware vs. software), Terminal navigation/flags/pipes, and operating system paths, permissions, and processes.",
          "Missions 4–5: Running Python scripts (hello.py), character encoding, and number_converter.py — a CLI script that converts a positive decimal number into binary and hexadecimal.",
          "Missions 6–8: Version control with Git commits, branches, and GitHub Pull Requests (PR #1 on update-about), networking fundamentals (LAN/MAN/WAN, DNS, routers, protocols), and a final submission review with evidence screenshots.",
        ],
        learned:
          "Confidence navigating directories in Terminal, understanding how computers represent data in binary and hexadecimal, writing and running basic Python programs, and keeping clean version history with Git and GitHub.",
        note: "Academic independent learning assignment — not a commercial product. Each mission has its own README and dedicated commit history.",
      },
      interactive: "number-converter",
    },
    {
      id: "llm-playground",
      chapter: "CASE 03",
      title: "LLM Playground",
      subtitle: "Groq API · Interactive Browser Tool",
      repoName: "llm-playground",
      repoUrl: "https://github.com/Anindita4505/llm-playground",
      liveUrl: "https://llm-playground-ashen.vercel.app/",
      image: "assets/images/project-playground.jpg",
      imageAlt: "Screenshot of the LLM Playground interface",
      type: "AI & ML Exploration",
      summary:
        "A browser-based playground for experimenting with large language models through the Groq API, with adjustable settings and streaming responses.",
      tags: ["HTML", "CSS", "JavaScript", "Groq API", "Server-Sent Events"],
      details: {
        purpose:
          "Make it easy to try different language models and see how generation settings change their responses.",
        problem:
          "Calling a model only from code makes it harder to compare settings. A visual workspace shows the effect of each change right away.",
        howItWorks: [
          "Setup: Enter your own Groq API key, pick a model, and adjust temperature, maximum completion tokens and stop sequences.",
          "Responses: Replies stream in real time using Fetch and Server-Sent Events, with reasoning output and web search for supported models.",
          "Insights: Shows prompt analysis, token usage, response speed and rate limits, and generates matching cURL and Python request examples.",
        ],
        learned:
          "How to work with an LLM API, handle streaming responses asynchronously, and understand what generation parameters do.",
        note: 'Static client-side web project. You need your own Groq API key. Live demo: https://llm-playground-ashen.vercel.app',
      },
      interactive: null,
    },
  ],

  // ── 4. SKILLS SECTION ───────────────────────────────────────────────────
  // Honest proficiency levels only — no fake percentages!
  skillGroups: [
    {
      category: "Programming",
      chapter: "I",
      icon: "code",
      description: "Building problem-solving habits and core syntax.",
      skills: [
        { name: "Python", level: "Basic working knowledge", note: "Scripts, input/output, number conversion exercises" },
      ],
    },
    {
      category: "Web Development",
      chapter: "II",
      icon: "layout",
      description: "Learning how the modern web is structured, styled, and made interactive.",
      skills: [
        { name: "HTML", level: "Basic", note: "Semantic structure, forms, links, and page layout" },
        { name: "CSS", level: "Basic", note: "Styling, spacing, color palettes, and responsive basics" },
        { name: "JavaScript", level: "Currently learning", note: "Interactivity, DOM updates, and core logic" },
      ],
    },
    {
      category: "Tools & Fundamentals",
      chapter: "III",
      icon: "terminal",
      description: "Everyday developer foundations practiced through coursework and assignments.",
      skills: [
        { name: "Git", level: "Basic familiarity", note: "Tracking changes, commits, and working with branches" },
        { name: "GitHub", level: "Basic familiarity", note: "Hosting repositories, READMEs, and Pull Requests" },
        { name: "Command Line", level: "Basic familiarity", note: "Directory navigation, file operations, flags, and pipes" },
        { name: "Number Systems", level: "Basic familiarity", note: "Decimal, binary, and hexadecimal conversion" },
      ],
    },
  ],

  // ── 5. EDUCATION SECTION ────────────────────────────────────────────────
  // No invented dates or graduation years — strictly verified facts.
  education: [
    {
      status: "Currently Pursuing",
      current: true,
      institution: "Newton School of Technology, S-VYASA University",
      credential: "B.Tech in Computer Science and Engineering",
      specialisation: "Specialisation in Artificial Intelligence and Machine Learning",
      highlight: "Ongoing Degree",
      description:
        "Focusing on programming fundamentals, core computer science concepts, and exploring Artificial Intelligence and Machine Learning through coursework, assignments, and coding competitions.",
    },
    {
      status: "Higher Secondary · Class 12",
      current: false,
      institution: "Shamayita Convent School, Bankura",
      credential: "Class 12 Board Examination",
      specialisation: "Senior Secondary Education",
      highlight: "81%",
      description:
        "Secured 81% in the Class 12 board examination. Also achieved National Rank 2 in the Bloom Computer Olympiad (BCO) 2025–26 during Class 12.",
    },
    {
      status: "Secondary · Class 10",
      current: false,
      institution: "Shamayita Convent School",
      credential: "Class 10 Board Examination",
      specialisation: "Secondary Education",
      highlight: "86%",
      description:
        "Secured 86% in the Class 10 board examination, building the academic foundation that sparked my interest in computer science and technology.",
    },
  ],

  // ── 6. CERTIFICATES & ACHIEVEMENTS ──────────────────────────────────────
  // To add a new certificate:
  //   1. Put the image (.png/.jpg) and original PDF (.pdf) inside assets/certificates/
  //   2. Copy one object below and update the title, issuer, image, and pdfUrl.
  certificates: [
    {
      id: "bco-rank-2",
      featured: true,
      badge: "National Topper · Rank 2",
      category: "Achievement",
      title: "Bloom Computer Olympiad (BCO) 2025–26",
      subtitle: "National Level — Rank 2",
      issuer: "Bloom (Founded by Arihant)",
      details: "Awarded to Anindita Das of Class 12, Shamayita Convent School, Bankura, for securing Rank 2 at the National Level.",
      dateOrSession: "2025–26 Session",
      image: "assets/certificates/bco-rank-2-national-topper.jpg",
      imageAlt: "Bloom Computer Olympiad 2025-26 National Topper Certificate awarding Rank 2 to Anindita Das",
      pdfUrl: "assets/certificates/bco-rank-2-national-topper.pdf",
      aspect: "portrait",
    },
    {
      id: "icpc-asia-west-2026",
      featured: false,
      badge: "Competitive Programming",
      category: "Participation",
      title: "ICPC Asia West Online Round 2026",
      subtitle: "Amritapuri Region",
      issuer: "ICPC Foundation · Amrita Vishwa Vidyapeetham",
      details: "Certificate of Participation presented to Anindita Das for actively participating in the ICPC Asia West Online Round 2026 — Amritapuri Region.",
      dateOrSession: "3 October 2026",
      image: "assets/certificates/icpc-asia-west-2026.png",
      imageAlt: "ICPC Asia West Online Round 2026 Amritapuri Region Certificate of Participation for Anindita Das",
      pdfUrl: "assets/certificates/icpc-asia-west-2026.pdf",
      aspect: "landscape",
    },
    {
      id: "argonyx-26",
      featured: false,
      badge: "Team Charmender",
      category: "Participation",
      title: "Argonyx'26 — Kalpavikas 2.0",
      subtitle: "Organised by RV University",
      issuer: "RV University · Unstop",
      details: "Certificate of Participation for Anindita Das from S-VYASA University (Deemed to be University), Jigani, Karnataka, competing as Team Charmender.",
      dateOrSession: "2026 Edition",
      image: "assets/certificates/argonyx-26-rv-university.png",
      imageAlt: "Argonyx'26 of Kalpavikas 2.0 Certificate of Participation issued by RV University for Team Charmender",
      pdfUrl: "assets/certificates/argonyx-26-rv-university.pdf",
      aspect: "landscape",
    },
  ],

  // ── 7. HOBBIES SECTION ──────────────────────────────────────────────────
  hobbies: [
    {
      chapter: "I",
      title: "Reading Books",
      subtitle: "Especially Novels",
      description:
        "Getting lost in well-written stories and characters — a quiet way to unwind, see the world from new perspectives, and keep imagination alive away from the screen.",
      image: "assets/images/hobby-books.jpg",
      imageAlt: "Cozy sunlit wooden window seat with stacked hardcover novels and a warm cup of tea",
    },
    {
      chapter: "II",
      title: "Listening to Music",
      subtitle: "Focus & Reset",
      description:
        "Whether I'm studying, experimenting with code, or watching the evening sky, music sets the right rhythm and helps me stay calm and focused.",
      image: "assets/images/hobby-music.jpg",
      imageAlt: "Serene twilight rooftop balcony with minimalist headphones resting near a sunset sky",
    },
    {
      chapter: "III",
      title: "Learning Martial Arts",
      subtitle: "Discipline & Balance",
      description:
        "Practicing martial arts builds patience, consistency, and mental focus — lessons that quietly carry over into learning difficult subjects in tech too.",
      image: "assets/images/hobby-martial-arts.svg",
      imageAlt: "Tranquil wooden dojo veranda opening onto a misty bamboo grove in golden morning light",
    },
  ],
};

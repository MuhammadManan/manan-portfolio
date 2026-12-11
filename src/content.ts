// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Muhammad Manan Azhar",
  shortName: "Manan",
  role: "Full Stack & Mobile Engineer",
  headline:
    "I build full stack products with Next.js and Node.js, and cross-platform mobile apps with Flutter.",
  intro:
    "2+ years shipping and maintaining production apps for US and international clients: web backends, Flutter mobile apps shipped to the App Store, Stripe Connect payments, and the post-launch work that keeps a live product healthy. Based in Lahore, working remotely.",
  status: "Open to remote full stack and AI engineering roles",
  location: "Lahore, Pakistan (UTC+5)",
  // NOTE: check this address. The resume spells it "mananazhae", which may be a typo.
  email: "muhammadmananazhae1212@gmail.com",
  linkedin: "https://linkedin.com/in/muhammad-manan1122",
  github: "https://github.com/MuhammadManan",
  resume: "/Muhammad-Manan-Azhar-Resume.pdf",
  photo: "/manan.png",
  siteUrl: "https://manan.vercel.app", // change after you deploy
};

export type Commit = {
  hash: string;
  title: string;
  client?: string;
  stack: string[];
  link?: { label: string; href: string };
  summary: string;
  points: string[];
};

export type Branch = {
  company: string;
  role: string;
  period: string;
  place: string;
  current?: boolean;
  commits: Commit[];
};

// Each project gets a short pseudo commit hash, derived from its title.
export const work: Branch[] = [
  {
    company: "The Hexaa",
    role: "Software Engineer (Full Stack)",
    period: "Dec 2024 to now",
    place: "Lahore",
    current: true,
    commits: [
      {
        hash: "a7f3c21",
        title: "mySylvan Marketplace+",
        client: "Sylvan Learning, USA",
        stack: ["Node.js", "Hapi", "Mongoose", "Angular", "Stripe", "AWS"],
        summary:
          "Modernized the backend of a live education marketplace and owned it through production and after.",
        points: [
          "Upgraded to Node.js 18, Hapi v21 and Mongoose 8 across separate upgrade and maintenance tracks, then took it to production.",
          "Migrated the Stripe integration to the Basil API version and fixed Stripe Connect onboarding for marketplace providers, working directly with the client team and Stripe Support.",
          "Owned post-launch stabilization: cleared a large backlog of client-reported bugs, including CloudFront/S3 image access failures and MongoDB connectivity issues.",
          "Wrote the backend upgrade migration guide and flagged security risks in review, including credentials exposed in startup logs and unpatched server images.",
          "Built a 76-case QA suite for the Stripe migration and produced weekly and monthly reports for client meetings.",
        ],
      },
      {
        hash: "3e9b0d4",
        title: "Chicago EMT",
        stack: ["Next.js", "Node.js", "Express", "MongoDB"],
        link: { label: "chicagoemt.vercel.app", href: "https://chicagoemt.vercel.app" },
        summary:
          "A full stack EMT training platform with an admin portal and a student and instructor portal.",
        points: [
          "JWT authentication with role-based access control and session management.",
          "Automated email notifications for user actions and system alerts with Nodemailer.",
          "Deployed on Vercel.",
        ],
      },
      {
        hash: "c41a8e7",
        title: "QT: Quit Smoking Time Tracker",
        client: "iOS client app",
        stack: ["Flutter", "FlutterFlow", "Firebase", "Cloudinary"],
        summary:
          "A production Flutter/FlutterFlow app for iOS: authentication, push notifications, real-time data and scheduled jobs on Firebase.",
        points: [
          "Built with Flutter and FlutterFlow, with custom Flutter code where the builder wasn't enough; Firebase for auth, push notifications and real-time data.",
          "Interactive progress charts with Syncfusion and scheduled background jobs for timely streak updates.",
          "Ran requirement meetings with the client end to end, resolved App Store review findings and shipped builds through TestFlight.",
        ],
      },
      {
        hash: "8d2f5b9",
        title: "Hexaa AI company website",
        stack: ["Next.js", "Supabase"],
        link: { label: "hexa-ai-frontend.vercel.app", href: "https://hexa-ai-frontend.vercel.app" },
        summary: "The company's official site, built for speed and search.",
        points: [
          "SEO-friendly pages and a responsive, reusable component structure.",
          "Faster loads through server-side rendering and efficient data fetching.",
        ],
      },
    ],
  },
  {
    company: "Findou8",
    role: "MERN Stack Developer, part-time",
    period: "Dec 2023 to Apr 2024",
    place: "Remote",
    commits: [
      {
        hash: "5b7e1f0",
        title: "Client web applications",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        summary: "Features and fixes across several client apps.",
        points: [
          "Implemented features and fixed bugs, supporting the team lead on code quality.",
          "Gathered requirements from clients and gave technical support through the lifecycle.",
        ],
      },
    ],
  },
  {
    company: "Techomnis",
    role: "MERN Stack Intern",
    period: "Apr 2023 to Nov 2023",
    place: "Lahore",
    commits: [
      {
        hash: "0f6c3a2",
        title: "Company website",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        summary: "Contributed to the company's official website inside an agile team.",
        points: ["Worked with sprint planning and task tracking."],
      },
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  stack: string[];
  live?: string;
  code?: string;
};

export const featuredProject: Project & { notes: string[] } = {
  name: "BuyBot",
  kind: "AI shopping assistant",
  description:
    "Browse curated categories, get AI-powered recommendations matched to what you need, and buy through Amazon. I use it as a live demo in client conversations because most of my client work can't be shown publicly.",
  notes: [
    "Personalized product recommendations powered by AI",
    "Curated categories for faster discovery",
    "Deployed on Vercel, responsive on mobile",
  ],
  stack: ["Next.js", "LLM API", "Vercel"],
  live: "https://ai-shopping-assistant-mocha.vercel.app/",
};

export const projects: Project[] = [
  {
    name: "Student Facility System",
    kind: "Final year project, 2024",
    description:
      "Connects students with kitchen and hostel owners for food orders and room bookings, with real-time chat and Stripe payments.",
    stack: ["MERN", "Socket.io", "Stripe", "Redux"],
    code: "https://github.com/MuhammadManan/Student_facility_System",
  },
  {
    name: "ProShop",
    kind: "E-commerce store",
    description: "A full e-commerce flow: catalog, cart, checkout and admin.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    code: "https://github.com/MuhammadManan",
  },
  {
    name: "Real-time chat",
    kind: "Messaging app",
    description: "Rooms and live messaging over WebSockets.",
    stack: ["Socket.io", "Node.js"],
    code: "https://github.com/MuhammadManan",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Next.js", "React", "Angular", "TypeScript", "Redux", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Hapi", "FastAPI", "REST APIs", "Socket.io", "JWT auth"] },
  { group: "AI", items: ["Claude API", "Model Context Protocol", "Agent Skills", "Prompt engineering", "Python"] },
  { group: "Data and cloud", items: ["MongoDB", "Mongoose", "Supabase", "Firebase", "AWS S3 and CloudFront", "Docker", "Vercel"] },
  { group: "Payments", items: ["Stripe", "Stripe Connect"] },
  { group: "Mobile", items: ["Flutter", "FlutterFlow", "Firebase", "React Native"] },
];

export const credentials: { title: string; issuer: string; detail?: string }[] = [
  { title: "Building with the Claude API", issuer: "Anthropic Academy" },
  { title: "Introduction to Model Context Protocol", issuer: "Anthropic Academy" },
  { title: "Claude Code in Action", issuer: "Anthropic Academy" },
  { title: "Introduction to Agent Skills", issuer: "Anthropic Academy" },
  { title: "Learning path", issuer: "Claude Partner Network", detail: "Completed" },
  { title: "Hands-On Generative AI", issuer: "Educosys", detail: "In progress" },
];

export const education = {
  degree: "BS Computer Science",
  school: "Government College University, Lahore",
  period: "2020 to 2024",
  detail: "CGPA 3.47",
};

// Context the "Ask about my work" assistant answers from.
export function profileForAI(): string {
  const w = work
    .map(
      (b) =>
        `${b.company}, ${b.role} (${b.period}):\n` +
        b.commits.map((c) => `- ${c.title}${c.client ? ` for ${c.client}` : ""} [${c.stack.join(", ")}]: ${c.summary} ${c.points.join(" ")}`).join("\n"),
    )
    .join("\n\n");
  return [
    `Name: ${profile.name}. ${profile.role}. ${profile.location}. ${profile.status}.`,
    profile.intro,
    `Work:\n${w}`,
    `Featured project: ${featuredProject.name}, ${featuredProject.description}`,
    `Other projects: ${projects.map((p) => `${p.name} (${p.stack.join(", ")}): ${p.description}`).join(" ")}`,
    `Skills: ${skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join("; ")}`,
    `Credentials: ${credentials.map((c) => `${c.title} (${c.issuer}${c.detail ? `, ${c.detail}` : ""})`).join("; ")}`,
    `Education: ${education.degree}, ${education.school}, ${education.period}, ${education.detail}.`,
    `Contact: ${profile.email}, ${profile.linkedin}, ${profile.github}.`,
  ].join("\n\n");
}

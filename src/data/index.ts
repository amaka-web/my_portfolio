export const personal = {
  name: "Chiamaka Faith Nwokolo",
  firstName: "Chiamaka",
  role: "Frontend Software Engineer",
  tagline: "Crafting beautiful, performant web experiences that feel alive.",
  bio: `I'm a Frontend Software Engineer who believes the best interfaces are the ones people don't notice — they just work, beautifully. I specialise in React, TypeScript, and modern CSS, turning complex requirements into clean, accessible, delightful products.`,
  bioExtended: `When I'm not pushing pixels and writing components, I'm deep in design systems, animation theory, or advocating for accessibility standards. I care about the craft at every level — from architecture to the 200ms hover transition that makes a button feel alive.`,
  location: "Nigeria",
  email: "chiamakafaith601@gmail.com",
  profileImage: "profile.jpeg",
  github: "https://github.com/amaka-web",
  linkedin: "https://www.linkedin.com/in/chiamaka-faith-708276366/",
  twitter: "/",
  resume: "/resume.pdf",
};

export const skills = {
  core: ["Javascript", "React", "TypeScript", "Next.js", "Vue.js"],
  styling: ["Tailwind CSS", "CSS Modules", "Framer Motion"],
  tools: ["Vite", "Git", "Figma"],
  learning: ["Backend Development", "Web Animations API"],
};

export const projects = [
  {
    id: 1,
    title: "Next Todo",
    category: "Task Management",
    year: "2024",
    description:
      "A modern, responsive todo application built with Next.js and TypeScript. Features real-time task management, beautiful animations, and an intuitive user interface for productivity.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    url: "https://next-todo-kz5k.vercel.app/",
    github: "https://github.com/amaka-web/next-todo",
    image: "design-system",
    featured: true,
    color: "#e8956a",
  },
  {
    id: 2,
    title: "Markdown Preview",
    category: "Web Application",
    year: "2024",
    description:
      "A real-time markdown editor and preview tool. Write markdown on the left, see live preview on the right with syntax highlighting and smooth animations.",
    tech: ["React", "TypeScript", "Markdown", "Tailwind CSS"],
    url: "https://markdown-preview-azure.vercel.app/",
    github: "https://github.com/amaka-web/markdown-preview",
    image: "finance",
    featured: true,
    color: "#4a8c6f",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    category: "Full-Stack App",
    year: "2024",
    description:
      "A comprehensive e-commerce platform with product catalog, shopping cart, and checkout flow. Features product filtering, search, and a beautiful product detail experience.",
    tech: ["React", "Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
    url: "https://e-commerce-tz98.vercel.app/",
    github: "https://github.com/amaka-web/ecommerce",
    image: "agency",
    featured: true,
    color: "#7b5ea7",
  },
  {
    id: 4,
    title: "BinIt - Waste Management",
    category: "Streaming Application",
    year: "2024",
    description: " A waste management platform that connects users with local waste disposal services. Features real-time tracking, service booking, and a user-friendly interface for managing waste efficiently.",
    url: "https://althub-team-15-97kt.vercel.app/",
    github: "https://github.com/ABIGAILMOJUME/ALTHUB_TEAM_15",
    image: "booking",
    featured: true,
    color: "#c4622d",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Meta Frontend Developer Professional Certificate",
    issuer: "Meta / Coursera",
    date: "September 2024",
    description:
      "Comprehensive program covering advanced React, UI/UX principles, accessibility, and modern JavaScript patterns.",
    url: "https://coursera.org/verify/professional-cert/meta-frontend-example",
    badge: "meta",
    color: "#0668E1",
  },
  {
    id: 2,
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "June 2024",
    description:
      "Foundational understanding of AWS cloud infrastructure, deployment pipelines, and cloud-native development patterns.",
    url: "https://aws.amazon.com/verification/example-cert-id",
    badge: "aws",
    color: "#FF9900",
  },
  {
    id: 3,
    title: "Google UX Design Certificate",
    issuer: "Google / Coursera",
    date: "March 2024",
    description:
      "End-to-end UX design process — user research, wireframing, prototyping, and usability testing principles.",
    url: "https://coursera.org/verify/google-ux-example-id",
    badge: "google",
    color: "#4285F4",
  },
  {
    id: 4,
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    date: "January 2023",
    description:
      "Deep dive into ES6+, functional programming, algorithmic thinking, and object-oriented patterns in JavaScript.",
    url: "https://freecodecamp.org/certification/chiamaka/javascript-algorithms-example",
    badge: "fcc",
    color: "#0a0a23",
  },
];

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  /* { label: "Projects", path: "/projects" }, */
  { label: "Certificates", path: "/certificates" },
  { label: "Contact", path: "/contact" },
  { label: "Resume", path: "/resume.pdf", external: true },
];


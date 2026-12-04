export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

export const personal = {
  name: "Ali Mukhtarli",
  logo: "Ali",
  headline: "Junior Software Developer | Frontend & Mobile",
  role: "Computer Engineering Student | Junior Software Developer",
  email: "alimukhtarli085@gmail.com",
  phoneDisplay: "+994 070 596 99 66",
  phoneHref: "tel:+9940705969966",
  location: "Baku, Azerbaijan",
  availability: "Open to internship opportunities",
  github: "https://github.com/AliMukhtarli",
  linkedin: "https://www.linkedin.com/in/ali-mukhtarli-6aa7b33ab/",
  cvHref: "/cv/AliMukhtarliCV.pdf",
  cvFileName: "AliMukhtarliCV.pdf",
  photo: "/ali-mukhtarli.jpeg",
  photoAlt: "Ali Mukhtarli",
};

export const hero = {
  greeting: "Hi, I'm Ali Mukhtarli",
  line1: "Junior Software Developer",
  line2: "Frontend & Mobile Developer",
  summary:
    "Computer Engineering student with practical experience in frontend and mobile development, passionate about building useful applications, exploring new technologies, and continuously improving my software development skills.",
};

export const about = {
  label: "About",
  title: "About Me",
  subtitle:
    "Building practical software solutions while continuously learning and exploring new technologies.",
  paragraphs: [
    "I am a Computer Engineering student at Khazar University, passionate about software development and technology. I enjoy learning new concepts, solving problems, and turning ideas into practical digital products.",
    "I have practical experience in frontend and mobile development. I have worked with HTML, CSS, JavaScript, React, Java, and mobile development technologies. I have also gained experience integrating REST APIs, building user interfaces, and collaborating in development teams.",
    "Beyond programming, I am actively involved in student initiatives, mentoring, and volunteering. Through these experiences, I have developed teamwork, leadership, communication, and problem-solving skills.",
  ],
  highlights: [
    {
      label: "Current Role",
      value: personal.role,
    },
    {
      label: "Location",
      value: personal.location,
    },
    {
      label: "Main Stack",
      value: "JavaScript / React / Java",
    },
  ],
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Leadership", href: "#leadership" },
  { name: "Contact", href: "#contact" },
];

export interface TimelineItem {
  title: string;
  organization: string;
  location?: string;
  period?: string;
  current?: boolean;
  achievements?: string[];
  technologies?: string[];
}

export const experience: TimelineItem[] = [
  {
    title: "Frontend Developer",
    organization: "Otogo",
    period: "March 2026 – July 2026",
    achievements: [
      "Developed and maintained the frontend of a business administration panel used by 13 automotive service businesses.",
      "Implemented dashboard, service management, booking, customer, vehicle, and service worker features, integrating APIs with search, filtering, and form validation.",
      "Built reusable UI components and responsive interfaces with navigation functionality, improving consistency across application screens.",
      "Collaborated in a 3-person development team using Git/GitHub, branch-based workflows, pull requests, and code reviews.",
    ],
    technologies: ["React", "JavaScript", "REST APIs", "Git", "GitHub", "CSS"],
  },
  {
    title: "Mobile Developer Intern",
    organization: "Desinftec",
    period: "January 2026 – March 2026",
    achievements: [
      "Worked in a startup environment while developing mobile applications under mentorship.",
      "Built sample features and developed practical skills in mobile architecture, UI development, and development best practices.",
      "Collaborated with a mentor while preparing to contribute to real startup projects.",
      "Strengthened problem-solving skills through real development scenarios and technical tasks.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub"],
  },
];

export const education: TimelineItem[] = [
  {
    title: "Bachelor of Science in Computer Engineering",
    organization: "Khazar University",
    location: "Baku, Azerbaijan",
    period: "September 2025 – Present",
  },
];

export interface ProjectItem {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: "center" | "left";
  tags: string[];
  sourceUrl: string;
  liveUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Miyav",
    description:
      "Android and Windows apps for pet walking, adoption, and pet care in Azerbaijan, built on one shared Java core. The product includes walk requests and offers, ratings, live walk tracking, adoption listings, and a desktop admin console.",
    image: "/projects/miyav.png",
    imageAlt: "Miyav Android screen showing pet walk listings",
    imageFit: "cover",
    imagePosition: "left",
    tags: ["Java", "Android", "JavaFX", "Supabase"],
    sourceUrl: "https://github.com/AliMukhtarli/Miyav",
  },
  {
    title: "Gəlmə Gətirsinlər",
    description:
      "A React and Express storefront. The homepage is a product marketing layout for Gəlmə Gətirsinlər, with wishlist, cart, checkout, order confirmation, and order tracking pages. Accounts, carts, wishlists, and orders are stored in SQLite, and a guest cart is merged into the account cart after sign-in.",
    image: "/projects/gelmeGetirsinler.png",
    imageAlt: "Gəlmə Gətirsinlər storefront homepage",
    imageFit: "cover",
    imagePosition: "left",
    tags: ["React", "React Router", "Vite", "Node.js", "Express", "SQLite"],
    sourceUrl: "https://github.com/AliMukhtarli/Marketing-Site",
  },
  {
    title: "NexChemical",
    description:
      "A Django chemical product catalogue with home, about, catalogue, product detail, and contact pages, plus a read-only REST API. The templates use the name Principal Chemistry, and a new database starts with no products.",
    image: "/projects/nexchemical.png",
    imageAlt: "NexChemical catalogue website",
    imageFit: "cover",
    imagePosition: "left",
    tags: ["Python", "Django", "Django REST Framework"],
    sourceUrl: "https://github.com/AliMukhtarli/NexChemical",
  },
  {
    title: "FARAH",
    description:
      "A multi-page furniture website with home, catalog, product detail, about, and contact pages. The catalog can be filtered, product content lives in local data files, and selected sections use Framer Motion and GSAP.",
    image: "/projects/farah.png",
    imageAlt: "FARAH furniture website",
    imageFit: "cover",
    imagePosition: "left",
    tags: ["React", "React Router", "Vite", "Framer Motion", "GSAP"],
    sourceUrl: "https://github.com/AliMukhtarli/FARAH",
  },
];

export const skillCategories: {
  category: string;
  skills: { name: string; level: SkillLevel }[];
}[] = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML & CSS", level: "Intermediate" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "React", level: "Intermediate" },
      { name: "Next.js", level: "Beginner" },
      { name: "TypeScript", level: "Beginner" },
    ],
  },
  {
    category: "Programming and Mobile Development",
    skills: [
      { name: "Java", level: "Intermediate" },
      { name: "OOP", level: "Intermediate" },
      { name: "Android", level: "Beginner" },
      { name: "Python", level: "Beginner" },
      { name: "SQL / SQLite", level: "Beginner" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "VS Code", level: "Intermediate" },
      { name: "Chrome DevTools", level: "Intermediate" },
      { name: "Figma", level: "Intermediate" },
    ],
  },
];

export const leadership: TimelineItem[] = [
  {
    title: "Education Mentor",
    organization: "DreamStarter",
    period: "October 15, 2025 – Present",
    current: true,
    achievements: [
      "Led a student-led initiative focused on helping IT students develop practical skills through self-study, mentoring, and real project experience, engaging 153 participants.",
      "Built and coordinated a student community around Khazar University, guiding participants through structured learning paths, practical tasks, and peer collaboration.",
      "Designed a development model focused on product thinking, teamwork, and real-world problem solving.",
    ],
  },
  {
    title: "Volunteer Coordinator",
    organization: "ICPC",
    period: "October 26, 2025",
    achievements: [
      "Served as the main coordinator for volunteers assigned to different rooms during the ICPC competition.",
      "Supervised the volunteers under my responsibility and handled operational issues that arose during the competition.",
      "Managed volunteer breaks and organized rotations for meals, refreshments, and other necessary activities.",
      "Coordinated participant catering in my assigned area so teams received the correct quantities of food and water.",
      "Kept operations running smoothly in the areas I was responsible for.",
    ],
  },
  {
    title: "Team Leader",
    organization: "RoboChallenge Azerbaijan",
    period: "July 13–14, 2026",
    achievements: [
      "Led the largest volunteer team at RoboChallenge Azerbaijan.",
      "Supervised volunteers across the competition hall, including Sumo, Fast Track, and other robotics categories.",
      "Managed break schedules and coordinated meal-break permissions for the team.",
      "Joined the award ceremony and coordinated delivery of medals, diplomas, and trophies to the stage for the participating children.",
    ],
  },
  {
    title: "Supervisor",
    organization: "World Judo Championships 2026",
    location: "Azerbaijan",
    period: "October 29, 2026",
    achievements: [
      "Worked as a Supervisor at the World Judo Championships held in Azerbaijan in 2026.",
      "Led and supervised a team of approximately 25 people.",
      "Coordinated the team members under my supervision and oversaw their assigned responsibilities.",
    ],
  },
  {
    title: "Staff",
    organization: "AFFA",
    period: "October 4, 2026 – Present",
    current: true,
    achievements: [
      "Currently working as Staff on the Gate Staff team at AFFA.",
      "Monitor and oversee gate operations during national team matches.",
      "Contribute to event organization, access control, and smooth match-day operations.",
    ],
  },
  {
    title: "Workforce",
    organization: "Baku City Circuit (BCC)",
    period: "October 14, 2026 – Present",
    current: true,
    achievements: [
      "Currently working on the Workforce team at Baku City Circuit.",
      "Support football event operations for all participating teams. I have assisted Sabah FC match operations, and the same workforce responsibilities cover the other teams.",
      "The workforce operation primarily supports UEFA Champions League matches and also assists with other relevant team matches.",
      "Contribute to the organization and operational coordination of these football events.",
    ],
  },
];

export const certificates = [
  {
    title: "BEBRAS",
    detail: "International Challenge on Informatics & Computational Thinking",
  },
  {
    title: "The Hour of Code",
    detail: "Demonstrating an Understanding of Basic Computer Science Concepts",
  },
  {
    title: "Remote Coding Student Webinar",
    detail: "Certificate of Participation",
  },
];

export const languages = [
  { name: "Azerbaijani", level: "Native" },
  { name: "English", level: "Intermediate" },
  { name: "Turkish", level: "Bilingual" },
  { name: "Russian", level: "Elementary" },
];

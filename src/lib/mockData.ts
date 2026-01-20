import { Profile, Project, Experience, TechStack } from "@/types";

// Mock Profile Data
export const mockProfile: Profile = {
  name: "Alex Rivera",
  introduction:
    "Full Stack Developer specializing in interactive web experiences and modern JavaScript frameworks",
  contactEmail: "alex.rivera@example.com",
  githubLink: "https://github.com/alexrivera",
  blogLink: "https://blog.alexrivera.dev",
  avatar: "https://via.placeholder.com/150",
};

// Mock Projects Data
export const mockProjects: Project[] = [
  {
    id: "1",
    title: "Neural-Net Dashboard",
    subtitle: "Real-time visualization for decentralized neural networks",
    dateRange: "2024-01 ~ 2024-06",
    coverImage: "https://via.placeholder.com/800x400?text=Neural+Dashboard",
    demoUrl: "https://neural-dashboard-demo.vercel.app",
    repoUrl: "https://github.com/alexrivera/neural-dashboard",
    techTags: ["React", "TypeScript", "Three.js", "Node.js", "WebGL"],
    description:
      "Architecting a real-time visualization layer for decentralized neural networks. This interface bridges the gap between complex backend node clusters and human-readable operational data.",
    content:
      "Implemented a custom GPU-instancing shader that offloads coordinate calculation from the CPU. This reduced frame-time by 68%. The system now handles over 50k data points in a 3D environment without visual stuttering.",
    sortOrder: 1,
    isFixed: true,
  },
  {
    id: "2",
    title: "E-Commerce Platform",
    subtitle: "Modern shopping experience with AI recommendations",
    dateRange: "2023-06 ~ 2023-12",
    coverImage: "https://via.placeholder.com/800x400?text=E-Commerce",
    demoUrl: "https://ecommerce-demo.vercel.app",
    repoUrl: "https://github.com/alexrivera/ecommerce-platform",
    techTags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    description:
      "Built a full-featured e-commerce platform with product management, cart functionality, and secure payment processing.",
    sortOrder: 2,
    isFixed: true,
  },
  {
    id: "3",
    title: "Task Management App",
    subtitle: "Collaborative project management tool",
    dateRange: "2023-01 ~ 2023-05",
    coverImage: "https://via.placeholder.com/800x400?text=Task+Manager",
    demoUrl: "https://taskmanager-demo.vercel.app",
    repoUrl: "https://github.com/alexrivera/task-manager",
    techTags: ["Vue.js", "Firebase", "Vuetify", "Cloud Functions"],
    description:
      "Created a real-time task management application with team collaboration features and project tracking.",
    sortOrder: 3,
    isFixed: false,
  },
];

// Mock Career/Experience Data
export const mockExperiences: Experience[] = [
  {
    id: "1",
    company: "TechCorp Inc.",
    position: "Senior Frontend Developer",
    startDate: "2022-03",
    endDate: undefined, // Current position
    description:
      "Leading frontend development initiatives • Implemented micro-frontend architecture • Mentored 5 junior developers • Improved Core Web Vitals by 40%",
    type: "Work",
  },
  {
    id: "2",
    company: "StartupLab",
    position: "Full Stack Developer",
    startDate: "2020-06",
    endDate: "2022-02",
    description:
      "Built MVP from scratch • Managed AWS infrastructure • Integrated payment systems • Achieved 10k+ active users",
    type: "Work",
  },
  {
    id: "3",
    company: "FreelanceDev",
    position: "Freelance Web Developer",
    startDate: "2019-01",
    endDate: "2020-05",
    description:
      "Delivered 20+ client projects • Specialized in React and Node.js • Maintained 5-star rating on Upwork",
    type: "Freelance",
  },
  {
    id: "4",
    company: "Code University",
    position: "Computer Science",
    startDate: "2015-09",
    endDate: "2019-06",
    description:
      "Bachelor's degree in Computer Science • GPA: 3.8/4.0 • Dean's List honoree",
    type: "Education",
  },
];

// Mock Tech Stack Data
export const mockTechStacks: TechStack[] = [
  // Frontend
  {
    id: "1",
    name: "React",
    proficiency: "Expert",
    category: "Frontend",
  },
  {
    id: "2",
    name: "TypeScript",
    proficiency: "Expert",
    category: "Frontend",
  },
  {
    id: "3",
    name: "Next.js",
    proficiency: "Advanced",
    category: "Frontend",
  },
  {
    id: "4",
    name: "Vue.js",
    proficiency: "Advanced",
    category: "Frontend",
  },
  {
    id: "5",
    name: "Tailwind CSS",
    proficiency: "Expert",
    category: "Frontend",
  },
  // Backend
  {
    id: "6",
    name: "Node.js",
    proficiency: "Advanced",
    category: "Backend",
  },
  {
    id: "7",
    name: "Express.js",
    proficiency: "Advanced",
    category: "Backend",
  },
  {
    id: "8",
    name: "PostgreSQL",
    proficiency: "Intermediate",
    category: "Backend",
  },
  {
    id: "9",
    name: "MongoDB",
    proficiency: "Intermediate",
    category: "Backend",
  },
  // DevOps
  {
    id: "10",
    name: "Docker",
    proficiency: "Intermediate",
    category: "DevOps",
  },
  {
    id: "11",
    name: "AWS",
    proficiency: "Intermediate",
    category: "DevOps",
  },
  {
    id: "12",
    name: "Vercel",
    proficiency: "Advanced",
    category: "DevOps",
  },
  // Tools
  {
    id: "13",
    name: "Git",
    proficiency: "Expert",
    category: "Tool",
  },
  {
    id: "14",
    name: "Figma",
    proficiency: "Advanced",
    category: "Tool",
  },
  {
    id: "15",
    name: "VS Code",
    proficiency: "Expert",
    category: "Tool",
  },
];

// Helper function to simulate API delay
export const simulateApiDelay = (ms: number = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Mock API functions
export async function getProfile(): Promise<Profile> {
  await simulateApiDelay();
  return mockProfile;
}

export async function getProjects(): Promise<Project[]> {
  await simulateApiDelay();
  // Sort by sortOrder
  return mockProjects.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCareer(): Promise<Experience[]> {
  await simulateApiDelay();
  // Sort by start date (newest first)
  return mockExperiences.sort((a, b) => {
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });
}

export async function getSkills(): Promise<TechStack[]> {
  await simulateApiDelay();
  return mockTechStacks;
}

// Get skills grouped by category
export async function getSkillsByCategory(): Promise<
  Record<string, TechStack[]>
> {
  const skills = await getSkills();
  return skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, TechStack[]>
  );
}

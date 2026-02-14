import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 1,
    title: "Project Alpha",
    description: "Placeholder project showcasing web development work with modern technologies.",
    image: "/images/placeholder-project.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: {
      demo: "https://example.com",
      github: "https://github.com/farmboy01/project-alpha"
    },
    featured: true,
    date: "2025-01"
  },
  {
    id: 2,
    title: "Project Beta",
    description: "Placeholder project demonstrating full-stack development capabilities.",
    image: "/images/placeholder-project.jpg",
    technologies: ["React", "Node.js", "PostgreSQL"],
    links: {
      github: "https://github.com/farmboy01/project-beta"
    },
    featured: true,
    date: "2024-12"
  },
  {
    id: 3,
    title: "Project Gamma",
    description: "Placeholder project highlighting design and user experience focus.",
    image: "/images/placeholder-project.jpg",
    technologies: ["Vue.js", "Nuxt", "CSS"],
    links: {
      demo: "https://example.com",
      github: "https://github.com/farmboy01/project-gamma"
    },
    featured: false,
    date: "2024-11"
  },
]

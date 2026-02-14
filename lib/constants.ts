import { NavItem, SocialLink } from '@/types'

export const SITE_METADATA = {
  title: "Ben Urich",
  description: "Developer | Powerlifter | Learner",
  url: "https://benurich.com",
  author: "Ben Urich",
}

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
]

export const HERO_CONTENT = {
  name: "Ben Urich",
  tagline: "Developer | Powerlifter | Learner",
  description: "Building modern web solutions and exploring the intersection of technology and human performance.",
  cta: {
    primary: { text: "View Projects", href: "/projects" },
    secondary: { text: "About Me", href: "/about" }
  }
}

export const ABOUT_CONTENT = {
  professional: {
    title: "Professional Background",
    paragraphs: [
      "Placeholder: Your professional experience and expertise...",
      "Placeholder: What drives your work and interests in technology...",
      "Placeholder: Current focus areas and ongoing learning..."
    ]
  },
  personal: {
    title: "Beyond the Code",
    paragraphs: [
      "Placeholder: Personal interests and hobbies...",
      "Placeholder: Your approach to powerlifting and fitness...",
      "Placeholder: Coffee enthusiasm and other passions..."
    ]
  }
}

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Email", href: "mailto:bdurich@gmail.com", icon: "Mail" },
  { name: "GitHub", href: "https://github.com/farmboy01", icon: "Github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/yourprofile", icon: "Linkedin" },
]

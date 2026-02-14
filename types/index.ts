export interface Project {
  id: number
  title: string
  description: string
  longDescription?: string
  image: string
  technologies: string[]
  links: {
    demo?: string
    github?: string
  }
  featured?: boolean
  date?: string
}

export interface NavItem {
  name: string
  href: string
  external?: boolean
}

export interface SocialLink {
  name: string
  href: string
  icon: string
}

export interface SEOMetadata {
  title: string
  description: string
  image?: string
  url?: string
}

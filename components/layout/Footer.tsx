import { SOCIAL_LINKS } from '@/lib/constants'
import { Container } from '@/components/ui/Container'
import { Mail, Github, Linkedin } from 'lucide-react'

const iconMap = {
  Mail,
  Github,
  Linkedin,
}

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <Container className="py-8">
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-6">
            {SOCIAL_LINKS.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap]
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={link.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              )
            })}
          </div>
          <div className="text-sm text-muted-foreground text-center">
            <p>© {new Date().getFullYear()} Ben Urich. Built with Next.js</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

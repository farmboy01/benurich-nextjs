import { projects } from '@/data/projects'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { ExternalLink, Github } from 'lucide-react'

export function FeaturedHighlights() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of recent work showcasing various technologies and approaches
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="flex flex-col animate-[slide-up_0.5s_ease-out]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="aspect-video bg-muted rounded-md mb-4 flex items-center justify-center text-muted-foreground">
                  Project Image
                </div>
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-muted-foreground mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/projects" variant="secondary">
            View All Projects
          </Button>
        </div>
      </Container>
    </section>
  )
}

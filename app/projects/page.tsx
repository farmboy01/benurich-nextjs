import { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of my web development projects and experiments.',
}

export default function ProjectsPage() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing various technologies, approaches, and ongoing learning
          </p>
        </div>

        {/* Projects Grid */}
        <ProjectGrid projects={projects} />

        {/* Empty State (if needed) */}
        {projects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No projects to display yet. Check back soon!
            </p>
          </div>
        )}
      </Container>
    </div>
  )
}

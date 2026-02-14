import { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { ABOUT_CONTENT } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Ben Urich - developer, powerlifter, and continuous learner.',
}

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
            <p className="text-xl text-muted-foreground">
              Developer, powerlifter, and perpetual learner
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Professional Section */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-primary">
                  {ABOUT_CONTENT.professional.title}
                </h2>
                <div className="space-y-4">
                  {ABOUT_CONTENT.professional.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Personal Section */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-primary">
                  {ABOUT_CONTENT.personal.title}
                </h2>
                <div className="space-y-4">
                  {ABOUT_CONTENT.personal.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section (Optional Enhancement) */}
          <div className="mt-16 p-8 bg-secondary rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-center">Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

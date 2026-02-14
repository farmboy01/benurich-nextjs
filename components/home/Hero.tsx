import { HERO_CONTENT } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent -z-10" />

      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-[fade-in_0.5s_ease-in-out]">
          {/* Greeting */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Hi, I'm {HERO_CONTENT.name.split(' ')[0]}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              {HERO_CONTENT.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {HERO_CONTENT.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button href={HERO_CONTENT.cta.primary.href} variant="primary">
              {HERO_CONTENT.cta.primary.text}
            </Button>
            <Button href={HERO_CONTENT.cta.secondary.href} variant="secondary">
              {HERO_CONTENT.cta.secondary.text}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

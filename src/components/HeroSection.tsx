import { useEffect, useMemo, useState } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import type { Company } from '@/lib/api/types'
import { cn } from '@/lib/utils'

const FALLBACK_HERO_BACKGROUND =
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=80'

const SLIDE_INTERVAL_MS = 6000
const SLIDE_DURATION_MS = 1200

function getHeroSlides(company: Company | null): string[] {
  const fromCollection = (company?.heroBackgrounds ?? [])
    .map((item) => item.image?.trim())
    .filter((image): image is string => Boolean(image))

  if (fromCollection.length > 0) {
    return fromCollection
  }

  const legacy = company?.heroBackground?.trim()
  if (legacy) {
    return [legacy]
  }

  return [FALLBACK_HERO_BACKGROUND]
}

export function HeroSection({ company }: { company: Company | null }) {
  const subtitle =
    company?.description?.trim() ||
    'Dale gusto a tu paladar'

  const slides = useMemo(() => getHeroSlides(company), [company])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setActiveIndex(0)
  }, [slides])

  useEffect(() => {
    if (slides.length <= 1) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [slides])

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={`${slide}-${index}`}
            aria-hidden={index !== activeIndex}
            className={cn(
              'hero-slide absolute inset-0 bg-cover bg-center',
              index === activeIndex ? 'hero-slide-active' : 'hero-slide-inactive',
            )}
            style={{
              backgroundImage: `url('${slide}')`,
              transitionDuration: `${SLIDE_DURATION_MS}ms`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(30,29,30,0.55)_100%)]" />

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {slides.map((slide, index) => (
            <button
              key={`${slide}-dot-${index}`}
              type="button"
              aria-label={`Ir a imagen ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'h-2 rounded-full transition-all duration-500',
                index === activeIndex
                  ? 'w-8 bg-brand'
                  : 'w-2 bg-white/50 hover:bg-white/80',
              )}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-10 px-6 py-28 md:flex-row md:items-center md:px-10">
        <div className="max-w-xl">
          <h1 className="animate-fade-up font-display text-6xl tracking-wide text-white md:text-8xl">
            Bienvenidos
          </h1>
          <p className="animate-fade-up animate-delay-1 mt-3 text-lg font-light text-white/90 md:text-2xl">
            {subtitle}
          </p>
        </div>

        <div className="animate-fade-in animate-delay-2 self-center md:self-auto">
          <BrandLogo
            name={company?.name}
            slogan={company?.slogan}
            logo={company?.logo}
          />
        </div>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { GalleryAlbumCard } from '@/components/GalleryAlbumCard'
import type { Galery } from '@/lib/api/types'
import { getGaleriesWithImages } from '@/lib/gallery'

interface GallerySectionProps {
  galeries: Galery[]
}

export function GallerySection({ galeries }: GallerySectionProps) {
  const recentGaleries = getGaleriesWithImages(galeries).slice(0, 3)

  if (recentGaleries.length === 0) return null

  return (
    <section id="galeria" className="bg-ink px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="animate-fade-up text-center font-display text-4xl tracking-wide text-white md:text-5xl">
          Galería
        </h2>

        <div className="animate-fade-up animate-delay-1 mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {recentGaleries.map((galery, index) => (
            <div
              key={galery.id}
              className="animate-fade-up"
              style={{ animationDelay: `${0.15 + index * 0.1}s` }}
            >
              <GalleryAlbumCard galery={galery} animated />
            </div>
          ))}
        </div>

        <div className="animate-fade-up animate-delay-2 mt-12 flex justify-center">
          <Link
            to="/galeria"
            className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Ver toda la galería
          </Link>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GalleryAlbumCard } from '@/components/GalleryAlbumCard'
import { GalleryAlbumExpandPanel } from '@/components/GalleryAlbumExpandPanel'
import {
  ImageLightbox,
  type LightboxImage,
  type LightboxOriginRect,
} from '@/components/ImageLightbox'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { BrandTheme } from '@/components/BrandTheme'
import { ApiError } from '@/lib/api/client'
import { getCompany, getGaleries } from '@/lib/api/services'
import type { Company, Galery } from '@/lib/api/types'
import {
  getGaleriesWithImages,
  getGalleryImages,
  getGalleryTitle,
} from '@/lib/gallery'
import { cn } from '@/lib/utils'

export function GalleryPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [galeries, setGaleries] = useState<Galery[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const albumRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const [lightbox, setLightbox] = useState<{
    images: LightboxImage[]
    index: number
    originRect: LightboxOriginRect | null
  } | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const [companyData, galeriesData] = await Promise.all([
          getCompany(),
          getGaleries(),
        ])

        if (cancelled) return

        setCompany(companyData)
        setGaleries(galeriesData)
        document.title = `Galería | ${companyData.name}`
      } catch (err) {
        if (cancelled) return
        setError(
          err instanceof ApiError
            ? err.message
            : 'No se pudo cargar la galería.',
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (expandedId === null) return

    const node = albumRefs.current.get(expandedId)
    if (!node) return

    const timer = window.setTimeout(() => {
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 120)

    return () => window.clearTimeout(timer)
  }, [expandedId])

  const galeriesWithImages = getGaleriesWithImages(galeries)

  function toggleExpanded(galeryId: number) {
    setExpandedId((current) => (current === galeryId ? null : galeryId))
  }

  function openLightbox(
    galery: Galery,
    imageIndex: number,
    event: React.MouseEvent<HTMLButtonElement>,
  ) {
    const images = getGalleryImages(galery)
    const title = getGalleryTitle(galery)
    const rect = event.currentTarget.getBoundingClientRect()

    setLightbox({
      index: imageIndex,
      originRect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
      images: images.map((image) => ({
        src: image.image!,
        alt: title,
        title,
      })),
    })
  }

  return (
    <div className="min-h-screen bg-ink text-cream">
      <BrandTheme accentColor={company?.accentColor} />
      <SiteHeader />

      {loading && (
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-sm text-muted">Cargando…</p>
        </div>
      )}

      {!loading && error && (
        <div className="flex min-h-screen items-center justify-center px-6">
          <p className="max-w-md text-center text-muted">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <main className="px-6 pb-20 pt-24 md:px-10">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10 flex flex-col items-center gap-4 text-center">
                <h1 className="animate-fade-up font-display text-4xl tracking-wide text-white md:text-5xl">
                  Galería
                </h1>
                <p className="animate-fade-up animate-delay-1 text-sm text-muted">
                  {galeriesWithImages.length}{' '}
                  {galeriesWithImages.length === 1 ? 'álbum' : 'álbumes'}
                </p>
                <Link
                  to="/"
                  className="animate-fade-up animate-delay-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
                >
                  Volver al inicio
                </Link>
              </div>

              {galeriesWithImages.length === 0 ? (
                <p className="text-center text-sm text-muted">
                  Aún no hay imágenes en la galería.
                </p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {galeriesWithImages.map((galery, albumIndex) => {
                    const isExpanded = expandedId === galery.id
                    const images = getGalleryImages(galery)

                    return (
                      <div
                        key={galery.id}
                        ref={(node) => {
                          if (node) albumRefs.current.set(galery.id, node)
                          else albumRefs.current.delete(galery.id)
                        }}
                        className={cn(
                          'animate-fade-up transition-[grid-column] duration-500 ease-out',
                          isExpanded && 'col-span-full',
                        )}
                        style={{
                          animationDelay: `${Math.min(albumIndex, 6) * 0.08}s`,
                        }}
                      >
                        <div
                          className={cn(
                            'transition-transform duration-500 ease-out',
                            isExpanded && 'mx-auto max-w-xs',
                          )}
                        >
                          <GalleryAlbumCard
                            galery={galery}
                            interactive
                            animated
                            expanded={isExpanded}
                            onClick={() => toggleExpanded(galery.id)}
                          />
                        </div>

                        <GalleryAlbumExpandPanel
                          open={isExpanded}
                          galery={galery}
                          images={images}
                          onImageClick={(index, event) =>
                            openLightbox(galery, index, event)
                          }
                        />
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </main>

          <SiteFooter company={company} />
        </>
      )}

      <ImageLightbox
        open={lightbox !== null}
        images={lightbox?.images ?? []}
        initialIndex={lightbox?.index ?? 0}
        originRect={lightbox?.originRect ?? null}
        onClose={() => setLightbox(null)}
      />
    </div>
  )
}

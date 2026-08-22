import type { Galery } from '@/lib/api/types'
import {
  getGalleryPreviewImages,
  getGalleryTitle,
} from '@/lib/gallery'
import { cn } from '@/lib/utils'

const stackLayerClasses = [
  'gallery-stack-layer gallery-stack-layer-0 rotate-[-8deg] -translate-x-3',
  'gallery-stack-layer gallery-stack-layer-1 z-10 rotate-0',
  'gallery-stack-layer gallery-stack-layer-2 rotate-[8deg] translate-x-3',
] as const

interface GalleryAlbumCardProps {
  galery: Galery
  onClick?: () => void
  expanded?: boolean
  interactive?: boolean
  animated?: boolean
}

export function GalleryAlbumCard({
  galery,
  onClick,
  expanded = false,
  interactive = false,
  animated = false,
}: GalleryAlbumCardProps) {
  const previewImages = getGalleryPreviewImages(galery)
  const title = getGalleryTitle(galery)

  const content = (
    <>
      <div className="relative mx-auto aspect-[4/3] w-full max-w-xs">
        {previewImages.map((image, index) => (
          <div
            key={image.id}
            className={cn(
              'absolute inset-0 overflow-hidden rounded-xl border border-white/10 shadow-xl',
              animated && stackLayerClasses[index],
              !animated && (index === 0
                ? 'rotate-[-8deg] -translate-x-3'
                : index === 1
                  ? 'z-10 rotate-0'
                  : 'rotate-[8deg] translate-x-3'),
            )}
          >
            <img
              src={image.image!}
              alt=""
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-1 text-center">
        <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-brand">
          {title}
        </h3>
        {expanded && (
          <p className="animate-gallery-expand text-xs text-muted">
            Toca de nuevo para cerrar
          </p>
        )}
      </div>
    </>
  )

  const wrapperClass = cn(
    'group gallery-album-card w-full rounded-2xl p-4 text-left',
    interactive &&
      'transition-colors duration-300 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand',
    expanded && 'gallery-album-card-expanded bg-white/5 ring-1 ring-white/10',
    animated && !interactive && 'cursor-default',
  )

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-expanded={expanded}
        className={wrapperClass}
      >
        {content}
      </button>
    )
  }

  return <article className={wrapperClass}>{content}</article>
}

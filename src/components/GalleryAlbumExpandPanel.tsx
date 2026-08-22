import type { Galery, GaleryImage } from '@/lib/api/types'
import { getGalleryTitle } from '@/lib/gallery'
import { cn } from '@/lib/utils'

interface GalleryAlbumExpandPanelProps {
  open: boolean
  galery: Galery
  images: GaleryImage[]
  onImageClick: (
    index: number,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => void
}

export function GalleryAlbumExpandPanel({
  open,
  galery,
  images,
  onImageClick,
}: GalleryAlbumExpandPanelProps) {
  const title = getGalleryTitle(galery)

  return (
    <div
      className={cn(
        'gallery-album-expand-panel grid',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            'grid gap-4 transition-all duration-500 ease-out sm:grid-cols-2 lg:grid-cols-3',
            open ? 'translate-y-0 pt-4 opacity-100' : '-translate-y-2 pt-0 opacity-0',
          )}
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={(event) => onImageClick(index, event)}
              className={cn(
                'aspect-[4/3] overflow-hidden rounded-2xl bg-ink-soft shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-xl hover:ring-2 hover:ring-brand/40',
                open && 'gallery-album-expand-image',
              )}
              style={open ? { animationDelay: `${index * 0.06}s` } : undefined}
            >
              <img
                src={image.image!}
                alt={`${title} ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 hover:scale-110"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

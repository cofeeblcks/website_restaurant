import type { Galery, GaleryImage } from '@/lib/api/types'

export function getGalleryTitle(galery: Galery): string {
  return galery.description?.trim() || `Galería #${galery.id}`
}

export function getGalleryImages(galery: Galery): GaleryImage[] {
  return (galery.galeryImages ?? []).filter((image) => Boolean(image.image))
}

export function getGalleryPreviewImages(galery: Galery): GaleryImage[] {
  return getGalleryImages(galery).slice(0, 3)
}

export function sortGaleriesByNewest(galeries: Galery[]): Galery[] {
  return [...galeries].sort((a, b) => {
    if (a.createdAt && b.createdAt) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
    return b.id - a.id
  })
}

export function getGaleriesWithImages(galeries: Galery[]): Galery[] {
  return sortGaleriesByNewest(galeries).filter(
    (galery) => getGalleryImages(galery).length > 0,
  )
}

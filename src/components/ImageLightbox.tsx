import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { HugeIcon } from '@/components/icons/HugeIcon'
import { cn } from '@/lib/utils'

export type LightboxImage = {
  src: string
  alt?: string
  title?: string
}

export type LightboxOriginRect = {
  top: number
  left: number
  width: number
  height: number
}

type ImageLightboxProps = {
  open: boolean
  images: LightboxImage[]
  initialIndex?: number
  originRect?: LightboxOriginRect | null
  onClose: () => void
}

const ANIMATION_MS = 450
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

function getTargetFrame() {
  const width = Math.min(window.innerWidth - 32, 1152)
  const height = window.innerHeight * 0.75
  const left = (window.innerWidth - width) / 2
  const top = (window.innerHeight - height) / 2

  return { top, left, width, height }
}

function getOriginTransform(origin: LightboxOriginRect, target: ReturnType<typeof getTargetFrame>) {
  const originCenterX = origin.left + origin.width / 2
  const originCenterY = origin.top + origin.height / 2
  const targetCenterX = target.left + target.width / 2
  const targetCenterY = target.top + target.height / 2

  return `translate(${originCenterX - targetCenterX}px, ${originCenterY - targetCenterY}px) scale(${origin.width / target.width}, ${origin.height / target.height})`
}

export function ImageLightbox({
  open,
  images,
  initialIndex = 0,
  originRect = null,
  onClose,
}: ImageLightboxProps) {
  const onCloseRef = useRef(onClose)
  const closeTimerRef = useRef<number | null>(null)
  const [index, setIndex] = useState(initialIndex)
  const [mounted, setMounted] = useState(open)
  const [expanded, setExpanded] = useState(false)
  const [showChrome, setShowChrome] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (open) {
      setMounted(true)
      setExpanded(false)
      setShowChrome(false)

      const expandFrame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setExpanded(true))
      })

      const chromeTimer = window.setTimeout(
        () => setShowChrome(true),
        ANIMATION_MS * 0.55,
      )

      return () => {
        cancelAnimationFrame(expandFrame)
        window.clearTimeout(chromeTimer)
      }
    }
  }, [open, initialIndex, images.length])

  useLayoutEffect(() => {
    if (open) {
      setIndex(Math.min(Math.max(initialIndex, 0), Math.max(images.length - 1, 0)))
    }
  }, [open, initialIndex, images.length])

  const hasMultiple = images.length > 1
  const current = images[index]
  const targetFrame = mounted ? getTargetFrame() : null

  const showPrevious = useCallback(() => {
    setIndex((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1,
    )
  }, [images.length])

  const showNext = useCallback(() => {
    setIndex((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1,
    )
  }, [images.length])

  const finishClose = useCallback(() => {
    setMounted(false)
    setExpanded(false)
    setShowChrome(false)
    onCloseRef.current()
  }, [])

  const handleClose = useCallback(() => {
    if (closeTimerRef.current !== null) return

    setShowChrome(false)
    setExpanded(false)

    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      finishClose()
    }, ANIMATION_MS)
  }, [finishClose])

  useEffect(() => {
    if (!mounted) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        handleClose()
        return
      }

      if (!hasMultiple || !expanded) return

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevious()
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNext()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mounted, hasMultiple, expanded, showNext, showPrevious, handleClose])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  if (!mounted || !current || !targetFrame || typeof document === 'undefined') {
    return null
  }

  const imageTransform = expanded
    ? 'translate(0px, 0px) scale(1, 1)'
    : originRect
      ? getOriginTransform(originRect, targetFrame)
      : 'translate(0px, 0px) scale(0.9)'

  const backdropOpacity = expanded ? 1 : originRect ? 0 : 0.25

  return createPortal(
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Cerrar visor"
        className="absolute inset-0 bg-black/85"
        style={{
          opacity: backdropOpacity,
          transition: `opacity ${ANIMATION_MS}ms ${EASING}`,
        }}
        onClick={handleClose}
      />

      <div
        className="pointer-events-none fixed overflow-hidden rounded-2xl bg-black/40 shadow-2xl"
        style={{
          top: targetFrame.top,
          left: targetFrame.left,
          width: targetFrame.width,
          height: targetFrame.height,
          transform: imageTransform,
          transition: `transform ${ANIMATION_MS}ms ${EASING}`,
        }}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt ?? current.title ?? 'Imagen ampliada'}
          className="h-full w-full object-contain"
        />
      </div>

      <div
        className={cn(
          'pointer-events-none fixed inset-0 flex flex-col items-center justify-center p-4 sm:p-8',
          showChrome ? 'pointer-events-auto' : '',
        )}
      >
        <div
          className={cn(
            'flex w-full max-w-6xl flex-col items-center gap-4 transition-opacity duration-300',
            showChrome ? 'opacity-100' : 'opacity-0',
          )}
          style={{ maxHeight: targetFrame.height + 120 }}
        >
          <div className="flex w-full items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              {current.title && (
                <p className="truncate text-sm font-medium text-white">{current.title}</p>
              )}
              {hasMultiple && (
                <p className="text-xs text-white/70">
                  {index + 1} de {images.length}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-black/60 px-3 py-2 text-sm text-white transition hover:bg-black/80"
            >
              <HugeIcon icon="cancel-01" className="size-4" />
              Cerrar
            </button>
          </div>

          <div
            className="relative w-full shrink-0"
            style={{ height: targetFrame.height }}
          >
            {hasMultiple && (
              <button
                type="button"
                aria-label="Imagen anterior"
                onClick={showPrevious}
                className="absolute left-0 top-1/2 z-10 -translate-x-2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 sm:translate-x-0"
              >
                <HugeIcon icon="arrow-left-01" className="size-5" />
              </button>
            )}

            {hasMultiple && (
              <button
                type="button"
                aria-label="Imagen siguiente"
                onClick={showNext}
                className="absolute right-0 top-1/2 z-10 translate-x-2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 sm:translate-x-0"
              >
                <HugeIcon icon="arrow-right-01" className="size-5" />
              </button>
            )}
          </div>

          {hasMultiple && (
            <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
              {images.map((image, imageIndex) => (
                <button
                  key={`${image.src}-${imageIndex}`}
                  type="button"
                  aria-label={`Ver imagen ${imageIndex + 1}`}
                  onClick={() => setIndex(imageIndex)}
                  className={cn(
                    'h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition',
                    imageIndex === index
                      ? 'border-brand'
                      : 'border-transparent opacity-70 hover:opacity-100',
                  )}
                >
                  <img
                    src={image.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

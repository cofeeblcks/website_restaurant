import { useEffect, useRef } from 'react'

type AdvancedMapMarkerProps = {
  map: google.maps.Map
  position: google.maps.LatLngLiteral
}

export function AdvancedMapMarker({ map, position }: AdvancedMapMarkerProps) {
  const markerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null)

  useEffect(() => {
    let cancelled = false

    async function createMarker() {
      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        'marker',
      )) as google.maps.MarkerLibrary

      if (cancelled) return

      if (markerRef.current) {
        markerRef.current.map = null
      }
      markerRef.current = new AdvancedMarkerElement({
        map,
        position,
      })
    }

    void createMarker()

    return () => {
      cancelled = true
      if (markerRef.current) {
        markerRef.current.map = null
      }
      markerRef.current = null
    }
  }, [map, position.lat, position.lng])

  return null
}

import { useMemo, useState } from 'react'
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api'
import { AdvancedMapMarker } from '@/components/AdvancedMapMarker'
import type { Company } from '@/lib/api/types'
import {
  GOOGLE_MAPS_API_KEY,
  GOOGLE_MAPS_LIBRARIES,
  GOOGLE_MAPS_MAP_ID,
} from '@/lib/config'

interface LocationSectionProps {
  company: Company | null
}

function parsePosition(company: Company | null): google.maps.LatLngLiteral | null {
  const primary = company?.coordinates?.[0]
  if (!primary) return null

  const lat = Number(primary.latitude)
  const lng = Number(primary.longitude)

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null

  return { lat, lng }
}

export function LocationSection({ company }: LocationSectionProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const position = useMemo(() => parsePosition(company), [company])

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'chancho-web-maps',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: GOOGLE_MAPS_LIBRARIES,
  })

  return (
    <section id="ubicacion" className="bg-ink px-6 py-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-center font-display text-4xl tracking-wide text-white md:text-5xl">
          Como encontrarnos?
        </h2>

        {(company?.address || company?.phone || company?.email) && (
          <div className="mb-8 flex flex-col items-center gap-1 text-center text-sm text-white/80 md:text-base">
            {company.address && <p>{company.address}</p>}
            {company.phone && (
              <a href={`tel:${company.phone}`} className="hover:text-brand">
                {company.phone}
              </a>
            )}
            {company.email && (
              <a href={`mailto:${company.email}`} className="hover:text-brand">
                {company.email}
              </a>
            )}
          </div>
        )}

        <div className="h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-ink-soft">
          {!position ? (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-muted">
              Aún no hay coordenadas de ubicación configuradas.
            </div>
          ) : !GOOGLE_MAPS_API_KEY ? (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-muted">
              Configura VITE_GOOGLE_MAPS_API_KEY para mostrar el mapa.
            </div>
          ) : loadError ? (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-brand">
              No se pudo cargar Google Maps.
            </div>
          ) : !isLoaded ? (
            <div className="flex h-full items-center justify-center text-sm text-muted">
              Cargando mapa…
            </div>
          ) : (
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              center={position}
              zoom={16}
              onLoad={setMap}
              onUnmount={() => setMap(null)}
              options={{
                mapId: GOOGLE_MAPS_MAP_ID,
                streetViewControl: false,
                mapTypeControl: true,
                zoomControl: true,
                fullscreenControl: false,
                clickableIcons: false,
              }}
            >
              {map && <AdvancedMapMarker map={map} position={position} />}
            </GoogleMap>
          )}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { GallerySection } from '@/components/GallerySection'
import { HeroSection } from '@/components/HeroSection'
import { LocationSection } from '@/components/LocationSection'
import { ProductsSection } from '@/components/ProductsSection'
import { SchedulesSection } from '@/components/SchedulesSection'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { BrandTheme } from '@/components/BrandTheme'
import {
  getCategories,
  getCompany,
  getGaleries,
  getProducts,
} from '@/lib/api/services'
import type { Category, Company, Galery, Product } from '@/lib/api/types'
import { ApiError } from '@/lib/api/client'

export function HomePage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [galeries, setGaleries] = useState<Galery[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const [companyData, categoriesData, productsData, galeriesData] =
          await Promise.all([
            getCompany(),
            getCategories(),
            getProducts(),
            getGaleries(),
          ])

        if (cancelled) return

        setCompany(companyData)
        setCategories(categoriesData)
        setProducts(productsData)
        setGaleries(galeriesData)
        document.title = `${companyData.name} | Restaurante`
      } catch (err) {
        if (cancelled) return
        setError(
          err instanceof ApiError
            ? err.message
            : 'No se pudo cargar la información del sitio.',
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
          <HeroSection company={company} />
          <SchedulesSection schedules={company?.schedules ?? []} />
          <ProductsSection categories={categories} products={products} />
          <GallerySection galeries={galeries} />
          <LocationSection company={company} />
          <SiteFooter company={company} />
        </>
      )}
    </div>
  )
}

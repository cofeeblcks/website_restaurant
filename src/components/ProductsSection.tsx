import { useMemo, useState } from 'react'
import type { Category, Product } from '@/lib/api/types'
import { cn, formatPrice } from '@/lib/utils'

interface ProductsSectionProps {
  categories: Category[]
  products: Product[]
}

export function ProductsSection({ categories, products }: ProductsSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<number | 'all'>('all')

  const filtered = useMemo(() => {
    if (activeCategoryId === 'all') return products
    return products.filter((product) => product.categoryId === activeCategoryId)
  }, [activeCategoryId, products])

  return (
    <section id="productos" className="bg-ink px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="animate-fade-up text-center font-display text-4xl tracking-wide text-white md:text-5xl">
          Nuestros deliciosos productos
        </h2>

        <div className="animate-fade-up animate-delay-1 mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            className={cn(
              'border-b-2 pb-1 text-sm font-medium transition',
              activeCategoryId === 'all'
                ? 'border-brand text-white'
                : 'border-transparent text-white/70 hover:text-white',
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategoryId(category.id)}
              className={cn(
                'border-b-2 pb-1 text-sm font-medium transition',
                activeCategoryId === category.id
                  ? 'border-brand text-white'
                  : 'border-transparent text-white/70 hover:text-white',
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => (
            <article
              key={product.id}
              className="animate-fade-up overflow-hidden rounded-2xl bg-ink-soft"
              style={{ animationDelay: `${Math.min(index, 6) * 0.08}s` }}
            >
              {product.image ? (
                <div className="aspect-[4/3] overflow-hidden bg-ink-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              ) : null}
              <div className="space-y-2 p-5">
                <h3 className="text-xl font-semibold text-white">{product.name}</h3>
                {product.description && (
                  <p className="text-sm text-muted">
                    {product.description}
                  </p>
                )}
                {product.valueCost != null && (
                  <p className="pt-1 text-lg font-semibold text-white">
                    {formatPrice(product.valueCost)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">
            No hay productos en esta categoría.
          </p>
        )}
      </div>
    </section>
  )
}

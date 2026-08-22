export const DEFAULT_BRAND_COLOR = '#27ae60'

export function normalizeHexColor(value: string | null | undefined): string | null {
  if (!value?.trim()) return null

  const color = value.trim()

  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    return color.toLowerCase()
  }

  if (/^#[0-9A-Fa-f]{3}$/.test(color)) {
    const hex = color.slice(1)
    return `#${hex[0]}${hex[0]}${hex[1]}${hex[1]}${hex[2]}${hex[2]}`.toLowerCase()
  }

  return null
}

export function resolveBrandColor(
  companyColor?: string | null,
  envColor?: string | null,
): string {
  return (
    normalizeHexColor(companyColor) ??
    normalizeHexColor(envColor) ??
    DEFAULT_BRAND_COLOR
  )
}

export function applyBrandColor(color: string): void {
  if (typeof document === 'undefined') return

  document.documentElement.style.setProperty('--color-brand', color)
}

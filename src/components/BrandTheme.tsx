import { useEffect } from 'react'
import { ENV_BRAND_COLOR } from '@/lib/config'
import { applyBrandColor, resolveBrandColor } from '@/lib/theme'

interface BrandThemeProps {
  accentColor?: string | null
}

export function BrandTheme({ accentColor }: BrandThemeProps) {
  useEffect(() => {
    applyBrandColor(resolveBrandColor(accentColor, ENV_BRAND_COLOR))
  }, [accentColor])

  return null
}

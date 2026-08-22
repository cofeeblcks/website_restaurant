import type { Company } from '@/lib/api/types'
import { HugeIcon } from '@/components/icons/HugeIcon'

/** Maps common social names to Hugeicons icon ids */
const iconMap: Record<string, string> = {
  facebook: 'facebook-01',
  'facebook-01': 'facebook-01',
  twitter: 'new-twitter',
  x: 'new-twitter',
  'new-twitter': 'new-twitter',
  discord: 'discord',
  linkedin: 'linkedin-01',
  'linkedin-01': 'linkedin-01',
  instagram: 'instagram',
  whatsapp: 'whatsapp',
  youtube: 'youtube',
  tiktok: 'tiktok',
}

interface SiteFooterProps {
  company: Company | null
}

function resolveSocialIcon(icon: string | null | undefined): string {
  if (!icon) return 'link-01'
  const key = icon.toLowerCase().replace(/^hugeicons:/, '')
  return iconMap[key] ?? key
}

export function SiteFooter({ company }: SiteFooterProps) {
  const links = company?.links ?? []

  return (
    <footer className="border-t border-white/15 bg-ink px-6 py-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.link}
              target="_blank"
              rel="noreferrer"
              className="text-white/80 transition hover:text-brand"
              aria-label={link.username ?? link.icon ?? 'Social'}
            >
              <HugeIcon
                icon={resolveSocialIcon(link.icon)}
                className="size-[22px]"
              />
            </a>
          ))}
        </div>

        <p className="text-center text-sm text-white/80">
          © 2026 CofeeBlcks | {company?.name ?? 'Chancho y Parrilla'} | Todos los
          derechos reservados.
        </p>
      </div>
    </footer>
  )
}

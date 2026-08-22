import { DASHBOARD_URL } from '@/lib/config'

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="flex items-center gap-6 px-6 py-5 md:px-10">
        <a
          href={DASHBOARD_URL}
          className="text-sm font-medium bg-brand px-4 py-2 rounded-md text-white/90 transition"
        >
          Panel admin
        </a>
      </nav>
    </header>
  )
}

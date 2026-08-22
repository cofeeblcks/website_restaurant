import { Icon } from '@iconify/react'
import { cn } from '@/lib/utils'

type HugeIconProps = {
  icon: string
  className?: string
}

export function HugeIcon({ icon, className }: HugeIconProps) {
  const resolved = icon.startsWith('hugeicons:') ? icon : `hugeicons:${icon}`

  return (
    <Icon
      icon={resolved}
      className={cn('inline-block shrink-0', className)}
      aria-hidden
    />
  )
}

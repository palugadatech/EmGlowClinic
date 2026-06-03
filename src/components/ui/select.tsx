import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Select({
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20',
        className,
      )}
      {...props}
    />
  )
}

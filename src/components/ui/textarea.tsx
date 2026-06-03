import type { TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-28 w-full resize-y rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-gold focus:ring-2 focus:ring-gold/20',
        className,
      )}
      {...props}
    />
  )
}

import { useState } from 'react'
import clsx from 'clsx'

interface StarRatingProps {
  value: number
  onChange?: (rating: number) => void
  size?: 'sm' | 'md' | 'lg'
  readonly?: boolean
}

const sizes = {
  sm: 'text-sm',
  md: 'text-xl',
  lg: 'text-2xl',
}

export function StarRating({ value, onChange, size = 'md', readonly = false }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)

  const display = hovered || value

  return (
    <div className="flex gap-0.5" role={readonly ? undefined : 'radiogroup'}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          className={clsx(
            sizes[size],
            'transition-transform leading-none',
            !readonly && 'cursor-pointer hover:scale-110 active:scale-95',
            readonly && 'cursor-default',
          )}
          aria-label={readonly ? undefined : `${star}점`}
        >
          <span className={display >= star ? 'text-amber-400' : 'text-gray-200'}>★</span>
        </button>
      ))}
    </div>
  )
}

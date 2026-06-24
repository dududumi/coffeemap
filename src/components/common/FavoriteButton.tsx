import clsx from 'clsx'

interface FavoriteButtonProps {
  isFavorite: boolean
  onToggle: () => void
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'w-7 h-7 text-sm',
  md: 'w-9 h-9 text-base',
  lg: 'w-11 h-11 text-xl',
}

export function FavoriteButton({ isFavorite, onToggle, size = 'md', className }: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
      className={clsx(
        sizes[size],
        'rounded-full flex items-center justify-center transition-all duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-coffee-500',
        isFavorite
          ? 'text-red-500 bg-red-50 hover:bg-red-100'
          : 'text-gray-400 bg-gray-100 hover:bg-gray-200 hover:text-red-400',
        className,
      )}
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  )
}

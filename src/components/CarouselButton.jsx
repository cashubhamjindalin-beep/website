function CarouselButton({ direction = 'next', onClick, label, tone = 'cyan' }) {
  const isPrev = direction === 'prev'
  const toneClasses =
    tone === 'navy'
      ? 'bg-[#0B3A5B] hover:bg-[#082A43] focus-visible:ring-[#0B3A5B] hover:text-[#D9A321]'
      : 'bg-[#0798D4] hover:bg-[#087EAF] focus-visible:ring-[#0798D4]'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 md:h-12 md:w-12 ${toneClasses}`}
    >
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        {isPrev ? (
          <path
            d="M10 3.5L5.5 8L10 12.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  )
}

export default CarouselButton

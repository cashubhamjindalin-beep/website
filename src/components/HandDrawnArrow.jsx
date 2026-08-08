function HandDrawnArrow({ side = 'left', className = '' }) {
  const isLeft = side === 'left'

  return (
    <svg
      className={`pointer-events-none absolute top-[52%] hidden h-[72px] w-[88px] -translate-y-1/2 text-[#D9A321] lg:block xl:h-[84px] xl:w-[104px] ${
        isLeft ? 'left-0 xl:left-2' : 'right-0 xl:right-2'
      } ${className}`}
      viewBox="0 0 120 100"
      fill="none"
      aria-hidden="true"
    >
      {isLeft ? (
        <>
          <path
            d="M18 18C28 42 34 58 92 72"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M74 58C86 66 94 70 98 76C90 74 82 74 74 76"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M102 18C92 42 86 58 28 72"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M46 58C34 66 26 70 22 76C30 74 38 74 46 76"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  )
}

export default HandDrawnArrow

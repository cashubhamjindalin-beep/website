function PerspectiveSlide({ slide, isAnimating }) {
  return (
    <div
      className={`perspective-slide grid h-full items-center gap-8 md:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 ${
        isAnimating ? 'is-leaving' : 'is-active'
      }`}
      aria-live="polite"
    >
      <div className="order-1 flex flex-col">
        <div className="overflow-hidden rounded-[22px] bg-white">
          <img
            src={slide.image}
            alt={`${slide.name}, ${slide.role}`}
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>

        <div className="mt-5">
          <p className="text-[18px] font-semibold tracking-[-0.015em] text-[#151515]">{slide.name}</p>
          <p className="mt-1 text-[14px] text-[#555B61]">{slide.role}</p>
        </div>
      </div>

      <div className="order-2 relative flex h-full flex-col justify-center pt-2 lg:pt-0">
        <span
          className="pointer-events-none absolute -top-1 right-0 select-none text-[96px] leading-none text-[#E8D6A8] md:text-[120px] lg:-top-4 lg:right-2"
          aria-hidden="true"
        >
          ”
        </span>

        <p className="relative z-10 max-w-[28ch] text-[clamp(24px,2.3vw,34px)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#151515]">
          {slide.heading}
        </p>

        <p className="relative z-10 mt-6 max-w-[40ch] text-[15.5px] leading-[1.65] text-[#555B61] md:text-[16px]">
          {slide.body}
        </p>

        {slide.highlight && (
          <p className="relative z-10 mt-5 border-l-[3px] border-[#D9A321] bg-[#EEF3F6] px-4 py-2.5 text-[14.5px] font-medium leading-[1.5] text-[#151515]">
            {slide.highlight}
          </p>
        )}
      </div>
    </div>
  )
}

export default PerspectiveSlide

function ImagePlaceholder({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(11, 58, 91, 0.10) 0%, rgba(11, 58, 91, 0) 70%)' }}
        aria-hidden="true"
      />

      <img
        src="/hero.png"
        alt="CA Shubham Jindal, Chartered Accountant and CFO Advisor"
        className="relative h-full w-full object-contain object-bottom"
      />
    </div>
  )
}

export default ImagePlaceholder

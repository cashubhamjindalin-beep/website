function Node({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border px-3 py-2 text-center text-[12px] font-medium leading-tight ${className}`}
    >
      {children}
    </div>
  )
}

function SlideOneVisual() {
  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-3">
        <Node className="border-[#E7E7E7] bg-[#F4F4F5] text-[#515151]">Retrieved</Node>
        <div className="flex justify-center" aria-hidden="true">
          <span className="h-5 w-px bg-[#D5D5D5]" />
        </div>
        <Node className="border-[#BFE4F5] bg-[#EAF7FC] text-[#087EAF]">Evaluated</Node>
        <div className="flex justify-center" aria-hidden="true">
          <span className="h-5 w-px bg-[#B8DCEF]" />
        </div>
        <Node className="border-[#0798D4] bg-[#0798D4] text-white shadow-[0_8px_18px_rgba(7,152,212,0.18)]">
          Recommended
        </Node>
      </div>
      <p className="text-[12.5px] leading-[1.5] text-[#8A8A8A]">
        Visibility alone does not create trust.
      </p>
    </div>
  )
}

function SlideTwoVisual() {
  const nodes = [
    { label: 'Published Work', strong: true },
    { label: 'Professional Profiles', strong: true },
    { label: 'Citations', strong: false },
    { label: 'Interviews', strong: true },
    { label: 'Trusted Sources', strong: false },
  ]

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="relative mx-auto flex min-h-[230px] w-full max-w-[280px] items-center justify-center">
        <div
          className="absolute inset-[18%] rounded-full border border-dashed border-[#D7E8F1]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex h-[88px] w-[88px] items-center justify-center rounded-full border border-[#0798D4] bg-[#EAF7FC] px-2 text-center text-[12px] font-semibold leading-tight text-[#087EAF]">
          Expert
          <br />
          Identity
        </div>

        {nodes.map((node, index) => {
          const positions = [
            'left-1/2 top-0 -translate-x-1/2',
            'right-0 top-[22%]',
            'right-[8%] bottom-[8%]',
            'left-[8%] bottom-[8%]',
            'left-0 top-[22%]',
          ]

          return (
            <div
              key={node.label}
              className={`absolute ${positions[index]} rounded-full border px-2.5 py-1.5 text-[10.5px] font-medium ${
                node.strong
                  ? 'border-[#BFE4F5] bg-white text-[#087EAF]'
                  : 'border-[#E7E7E7] bg-[#F7F7F8] text-[#8A8A8A]'
              }`}
            >
              {node.label}
            </div>
          )
        })}
      </div>
      <p className="text-[12.5px] leading-[1.5] text-[#8A8A8A]">
        Verifiable authority depends on connected evidence.
      </p>
    </div>
  )
}

function SlideThreeVisual() {
  const nodes = ['Bookkeeping', 'MIS', 'Cash Flow', 'Payroll', 'GST', 'Reporting']

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="relative mx-auto flex min-h-[230px] w-full max-w-[280px] items-center justify-center">
        <svg
          className="absolute inset-0 h-full w-full text-[#D5DCE2]"
          viewBox="0 0 280 230"
          fill="none"
          aria-hidden="true"
        >
          <path d="M140 115L70 48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M140 115L210 48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M140 115L250 115" stroke="currentColor" strokeWidth="1.5" />
          <path d="M140 115L210 182" stroke="currentColor" strokeWidth="1.5" />
          <path d="M140 115L70 182" stroke="currentColor" strokeWidth="1.5" />
          <path d="M140 115L30 115" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="70" cy="48" r="2.5" fill="#D9A321" />
          <circle cx="210" cy="48" r="2.5" fill="#D9A321" />
          <circle cx="250" cy="115" r="2.5" fill="#D9A321" />
          <circle cx="210" cy="182" r="2.5" fill="#D9A321" />
          <circle cx="70" cy="182" r="2.5" fill="#D9A321" />
          <circle cx="30" cy="115" r="2.5" fill="#D9A321" />
        </svg>

        <div className="relative z-10 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-[#0B3A5B] bg-[#0B3A5B] px-2 text-center text-[12px] font-semibold leading-tight text-white">
          BUSINESS
          <br />
          CONTROL
        </div>

        {nodes.map((label, index) => {
          const positions = [
            'left-[8%] top-[12%]',
            'right-[8%] top-[12%]',
            'right-0 top-1/2 -translate-y-1/2',
            'right-[10%] bottom-[10%]',
            'left-[10%] bottom-[10%]',
            'left-0 top-1/2 -translate-y-1/2',
          ]

          return (
            <div
              key={label}
              className={`absolute ${positions[index]} rounded-full border border-[#C8D4DD] bg-white px-2.5 py-1.5 text-[10.5px] font-medium text-[#0B3A5B]`}
            >
              {label}
            </div>
          )
        })}
      </div>
      <p className="text-[12.5px] leading-[1.5] text-[#555B61]">
        Financial control improves when every process works together.
      </p>
    </div>
  )
}

function TruthVisual({ slideId }) {
  return (
    <div className="h-full rounded-[20px] border border-[#E7E7E7] bg-white p-5 md:p-6" aria-hidden="true">
      {slideId === 1 && <SlideOneVisual />}
      {slideId === 2 && <SlideTwoVisual />}
      {slideId === 3 && <SlideThreeVisual />}
    </div>
  )
}

export default TruthVisual

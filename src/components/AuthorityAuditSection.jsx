import Reveal from './Reveal'

const financeSystems = [
  { letter: 'B', label: 'Bookkeeping', bg: 'bg-[#E8EEF2]' },
  { letter: 'M', label: 'MIS', bg: 'bg-white' },
  { letter: 'C', label: 'Cash Flow', bg: 'bg-[#F1F1F1]' },
  { letter: 'P', label: 'Payroll', bg: 'bg-[#EEF2F5]' },
  { letter: 'G', label: 'GST', bg: 'bg-white' },
  { letter: 'R', label: 'Reporting', bg: 'bg-[#F1F1F1]' },
]

function HandDrawnCircle() {
  return (
    <svg
      className="pointer-events-none absolute left-1/2 top-1/2 h-[180%] w-[400%] -translate-x-1/2 -translate-y-1/2 text-[#D9A321]"
      viewBox="0 0 220 70"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 35C16 15 54 5 109 5C166 5 203 17 208 35C211 54 166 66 109 66C53 66 15 54 12 35Z"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M20 34C27 18 60 11 108 11C156 11 192 20 198 34"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  )
}

function SignalBadges() {
  return (
    <div className="flex items-center overflow-x-auto pb-1">
      {financeSystems.map((system, index) => (
        <Reveal
          key={system.label}
          direction="none"
          delay={120 + index * 70}
          duration={500}
          as="span"
          title={system.label}
          aria-label={system.label}
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E6E6] text-[13px] font-medium text-[#555B61] ${system.bg} ${
            index === 0 ? '' : '-ml-2.5'
          }`}
        >
          {system.letter}
        </Reveal>
      ))}
    </div>
  )
}

function AuthorityAuditSection() {
  return (
    <section className="bg-white py-9 md:py-11 xl:py-12" id="financial-control" aria-labelledby="authority-audit-title">
      <div className="mx-auto w-full max-w-[1360px] px-5 md:px-8 xl:px-[56px]">
        <Reveal direction="up" distance={18} duration={700}>
          <div className="rounded-[30px] bg-[#F5F6F7] p-[22px] shadow-[0_6px_24px_rgba(0,0,0,0.03)] sm:p-6 md:p-10 lg:p-11 xl:p-[56px]">
            <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:grid-cols-[1.14fr_0.9fr] lg:gap-11 xl:gap-12">
              <Reveal direction="up" delay={80} distance={14} duration={650} className="min-w-0 max-w-[640px]">
                <h2
                  id="authority-audit-title"
                  className="text-[clamp(28px,2.95vw,46px)] font-semibold leading-[1.14] tracking-[-0.022em] text-[#151515] md:text-[clamp(34px,3.7vw,38px)] lg:text-[clamp(40px,3.35vw,46px)]"
                >
                  If Your Finances Are
                  <br />
                  <span className="relative inline-block px-2.5 py-0.5">
                    <HandDrawnCircle />
                    <span className="relative z-10 text-[#0B3A5B]">STRUCTURED</span>
                  </span>
                  <span>,</span>
                  <br />
                  It Should Be Easier to
                  <br />
                  Plan, Decide and Grow.
                  <br />
                  <span className="font-medium text-[#0B3A5B]">Let&apos;s Strengthen the</span>
                  <br />
                  <span className="font-medium text-[#0B3A5B]">Systems Behind Them.</span>
                </h2>

                <p className="mt-6 max-w-[43ch] text-[15.5px] leading-[1.62] text-[#555B61] md:text-[16.5px] lg:text-[17px]">
                  For growing businesses whose numbers exist—but are not yet clearly{' '}
                  <span className="font-medium text-[#0B3A5B]">organized</span>,{' '}
                  <span className="font-medium text-[#0B3A5B]">visible</span>, or{' '}
                  <span className="font-medium text-[#0B3A5B]">decision-ready</span>.
                </p>

                <div className="mt-6 flex items-center gap-3.5">
                  <SignalBadges />
                  <p className="text-[14px] leading-[1.45] text-[#555B61]">
                    <span className="font-medium text-[#555B61]">6 connected</span> finance systems
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3.5 sm:items-start lg:flex-row lg:items-center lg:gap-3">
                  <a
                    href="#contact"
                    className="group inline-flex min-h-[56px] w-full items-center justify-center gap-1.5 rounded-full bg-[#0B3A5B] px-7 py-3 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 sm:w-auto sm:px-8 lg:whitespace-nowrap"
                  >
                    <span>Book Your Financial Review</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:text-[#D9A321]">
                      →
                    </span>
                  </a>

                  <div className="flex max-w-[338px] items-start gap-2.5 pt-0.5 text-[13px] leading-[1.42] text-[#555B61]">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#D9A321]/50 text-[10px] text-[#D9A321]"
                      aria-hidden="true"
                    >
                      i
                    </span>
                    <p>
                      A focused review of how your accounts, reporting, cash flow and compliance work
                      together.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="right" delay={160} distance={20} duration={700} className="min-w-0">
                <aside>
                  <div className="ml-auto max-w-[520px] overflow-hidden rounded-[26px]">
                    <img
                      src="/2ndsection.png"
                      alt="Connected financial control dashboard showing bookkeeping, MIS, cash flow, compliance, planning and reporting"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AuthorityAuditSection

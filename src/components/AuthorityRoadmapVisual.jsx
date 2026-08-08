function StageIcon({ type }) {
  if (type === 'review') {
    return (
      <svg className="h-5 w-5 text-[#EEF3F6]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="2.5" width="10" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 6.5h5M5.5 9.5h3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="13.5" cy="13.5" r="3" stroke="#D9A321" strokeWidth="1.4" />
        <path d="M15.7 15.7L18 18" stroke="#D9A321" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'structure') {
    return (
      <svg className="h-5 w-5 text-[#EEF3F6]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="15" cy="5" r="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="10" cy="15" r="2.2" stroke="#D9A321" strokeWidth="1.4" />
        <path d="M6.5 6.2L8.8 13.2M13.5 6.2L11.2 13.2" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    )
  }

  return (
    <svg className="h-5 w-5 text-[#EEF3F6]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.5l5.5 2.2v5c0 3.4-2.3 5.8-5.5 7.3-3.2-1.5-5.5-3.9-5.5-7.3v-5L10 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10.2l1.8 1.8 3.4-3.6"
        stroke="#D9A321"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const stages = [
  {
    id: 'review',
    title: 'Review',
    support: 'Understand how your finances operate today.',
    items: ['Accounts status', 'Reporting gaps', 'Cash visibility'],
  },
  {
    id: 'structure',
    title: 'Structure',
    support: 'Connect records, processes and responsibilities.',
    items: ['Bookkeeping', 'Reconciliations', 'Monthly closing', 'Documents'],
  },
  {
    id: 'strengthen',
    title: 'Strengthen',
    support: 'Build clearer reporting and financial control.',
    items: ['MIS reporting', 'Cash flow', 'Compliance', 'CFO support'],
  },
]

const statusPills = ['Finances reviewed', 'Gaps identified', 'Roadmap ready']

function StatusPill({ label, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#0B3A5B] px-2.5 py-1 text-[10.5px] text-[#C8D4DD] ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9A321]" aria-hidden="true" />
      {label}
    </span>
  )
}

function AuthorityRoadmapVisual({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="pointer-events-none absolute -left-8 top-1/2 h-[70%] w-[70%] -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(217,163,33,0.10) 0%, rgba(217,163,33,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div
        className="roadmap-panel relative w-[min(560px,92vw)] overflow-hidden rounded-[26px] border border-[#0B3A5B] bg-[#082A43] p-5 shadow-[0_24px_50px_rgba(8,42,67,0.35)] sm:p-6"
        aria-label="Financial Control Roadmap"
      >
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#B8C5CE] sm:text-[13px]">
              Financial Control Roadmap
            </p>
            <p className="mt-1 max-w-[28ch] text-[13px] leading-[1.45] text-[#A8B6BF]">
              A practical path from scattered numbers to confident decisions
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:max-w-[220px] sm:justify-end lg:max-w-none">
            {statusPills.map((pill, index) => (
              <StatusPill
                key={pill}
                label={pill}
                className={index === 2 ? 'hidden lg:inline-flex' : undefined}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {stages.map((stage, index) => (
            <div key={stage.id} className="relative">
              {index < stages.length - 1 && (
                <span className="absolute left-[21px] top-[46px] h-[calc(100%-10px)] w-px bg-[#1E3F55]" />
              )}

              <div className="relative rounded-[16px] border border-[#D8E4EA] bg-[#F5F6F7] p-3.5 sm:p-4">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3A5B]">
                    <StageIcon type={stage.id} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-[15px] font-semibold text-[#151515]">{stage.title}</p>
                      <span
                        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF3F6]"
                        aria-hidden="true"
                      >
                        <svg className="h-2.5 w-2.5 text-[#D9A321]" viewBox="0 0 10 10" fill="none">
                          <path
                            d="M2 5.2l2 2 4-4.2"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#555B61]">{stage.support}</p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {stage.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#D8E4EA] bg-white px-2 py-0.5 text-[11px] text-[#555B61]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AuthorityRoadmapVisual

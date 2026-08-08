function DashboardIcon() {
  return (
    <svg className="h-12 w-12 text-[#151515]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="10" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 18h32" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 28v6M22 24v10M30 26v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M13 33c4-5 7-3 10-7s6-4 11-2"
        stroke="#D9A321"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="34" cy="24" r="1.6" fill="#D9A321" />
    </svg>
  )
}

function AccountingSystemsIcon() {
  return (
    <svg className="h-12 w-12 text-[#151515]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M12 10h16l8 8v20H12V10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M28 10v8h8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 24h12M17 29h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="36" cy="30" r="3" stroke="#0B3A5B" strokeWidth="1.5" />
      <circle cx="40" cy="38" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="30" cy="38" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M34 32l-2.5 4.5M38 32l2.5 4.5" stroke="#D9A321" strokeWidth="1.3" />
    </svg>
  )
}

function ComplianceIcon() {
  return (
    <svg className="h-12 w-12 text-[#151515]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M14 8h14l8 8v24H14V8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M28 8v8h8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M18 23h10M18 28h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M30 28.5l4.5 2.2v5c0 2.8-1.9 4.7-4.5 5.8-2.6-1.1-4.5-3-4.5-5.8v-5L30 28.5Z"
        stroke="#0B3A5B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M27.8 34.1l1.7 1.7 3.2-3.3"
        stroke="#D9A321"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AdvisoryIcon() {
  return (
    <svg className="h-12 w-12 text-[#151515]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M12 9h18l8 8v22H12V9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M30 9v8h8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 23h12M17 28h9M17 33h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="34" cy="33" r="5.5" stroke="#0B3A5B" strokeWidth="1.6" />
      <path d="M38 37l3.2 3.2" stroke="#D9A321" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

const icons = {
  dashboard: DashboardIcon,
  accounting: AccountingSystemsIcon,
  compliance: ComplianceIcon,
  advisory: AdvisoryIcon,
}

function ServiceCard({ icon, title, description, cta, href, featured = false }) {
  const Icon = icons[icon]

  return (
    <article
      className={`group relative flex h-full min-h-[270px] flex-col rounded-[26px] bg-[#F5F6F7] p-[30px] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(15,23,42,0.05)] md:min-h-[290px] md:p-8 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        featured
          ? 'border border-[#D8E4EA] shadow-[0_8px_22px_rgba(11,58,91,0.06)]'
          : 'border border-[#ECECEC] hover:border-[#D8E4EA]'
      }`}
    >
      {featured && (
        <span className="absolute left-7 top-0 h-[3px] w-10 rounded-full bg-[#D9A321] md:left-8" aria-hidden="true" />
      )}

      <div className="mb-5 transition-transform duration-300 group-hover:-translate-y-px motion-reduce:transform-none">
        <Icon />
      </div>

      <h3 className="max-w-[18ch] text-[21px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0B3A5B] md:text-[22px]">
        {title}
      </h3>

      <p className="mt-3 text-[15px] leading-[1.55] text-[#555B61] md:text-[15.5px]">{description}</p>

      <a
        href={href}
        className="group/btn mt-auto inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B3A5B] px-[18px] py-[11px] text-[13.5px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
      >
        <span>{cta.replace(' →', '')}</span>
        <span className="transition-transform duration-300 group-hover/btn:translate-x-[2px] group-hover/btn:text-[#D9A321]">
          →
        </span>
      </a>
    </article>
  )
}

export default ServiceCard

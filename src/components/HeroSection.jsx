import ImagePlaceholder from './ImagePlaceholder'
import Reveal from './Reveal'

function ProofModule({ className = '' }) {
  return (
    <div className={className}>
      <p className="flex items-end gap-2 text-[#0B3A5B]">
        <span className="pb-1 text-[34px] leading-none text-[#D9A321]">↑</span>
        <span className="text-[clamp(46px,4.8vw,54px)] font-medium leading-none">360°</span>
      </p>
      <p className="mt-1 text-[16px] italic leading-[1.4] text-[#151515]">
        Financial clarity and compliance
      </p>
      <p className="mt-3 text-[12.5px] leading-[1.55] text-[#555B61]">
        Accounting · MIS · Cash Flow · Tax · Compliance
      </p>

      <svg className="mt-3 h-5 w-[165px] text-[#D9A321]" viewBox="0 0 165 20" fill="none" aria-hidden="true">
        <path
          d="M3 13C26 5 48 17 73 11C95 6 111 15 131 9C140 7 151 9 162 5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
      <div
        className="pointer-events-none absolute left-1/2 top-3 z-0 w-[140%] -translate-x-1/2 select-none text-center text-[clamp(56px,12vw,190px)] font-medium leading-none tracking-[-0.04em] text-[rgba(20,30,40,0.07)] md:top-6"
        aria-hidden="true"
      >
        Shubham Jindal
      </div>

      <div className="relative z-10 mx-auto min-h-[680px] w-full max-w-[1440px] px-5 pb-10 pt-8 md:px-8 md:pb-12 md:pt-10 xl:px-[56px]">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6 xl:h-[calc(100vh-90px)] xl:min-h-[680px] xl:max-h-[860px] xl:items-end xl:gap-0">
          <Reveal
            direction="up"
            delay={180}
            duration={700}
            distance={18}
            threshold={0.08}
            rootMargin="0px"
            className="order-3 md:order-2 md:col-span-4 xl:order-1 xl:col-span-3 xl:pb-28"
          >
            <article className="w-full max-w-[340px] rounded-[18px] bg-[#F5F6F7] p-7 shadow-[0_8px_24px_rgba(0,0,0,0.03)] md:p-8 xl:ml-[2.5vw]">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#D9A321]">
                For Growing Businesses
              </p>
              <h2 className="mt-3 text-[clamp(24px,2.1vw,27px)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0B3A5B]">
                Do Your Numbers Give You Real Control?
              </h2>
              <p className="mt-5 max-w-[32ch] text-[14.5px] leading-[1.55] text-[#555B61]">
                Identify gaps in your accounting, reporting, cash flow and compliance systems before
                they become business problems.
              </p>
              <a
                href="#contact"
                className="group mt-7 inline-flex items-center gap-1.5 rounded-full bg-[#0B3A5B] px-5 py-[13px] text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
              >
                <span>Book a Financial Review</span>
                <span className="transition-transform duration-300 group-hover:translate-x-[2px]">→</span>
              </a>
            </article>
          </Reveal>

          <Reveal
            direction="none"
            delay={80}
            duration={780}
            threshold={0.05}
            rootMargin="0px"
            className="order-2 md:order-3 md:col-span-5 xl:order-2 xl:col-span-5 xl:self-end"
          >
            <div className="relative mx-auto w-full max-w-[560px] xl:max-w-[540px] 2xl:max-w-[560px]">
              <ImagePlaceholder className="h-[470px] sm:h-[520px] md:h-[560px] lg:h-[610px] xl:h-[630px]" />
            </div>
          </Reveal>

          <Reveal
            direction="up"
            delay={260}
            duration={720}
            distance={16}
            threshold={0.08}
            rootMargin="0px"
            className="order-1 md:order-1 md:col-span-7 xl:order-3 xl:col-span-4 xl:pb-24"
          >
            <div className="w-full max-w-[355px] xl:ml-auto xl:mr-[1.5vw]">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#D9A321]">
                Chartered Accountant & CFO Advisor
              </p>

              <h1
                id="hero-title"
                className="mt-3 text-[clamp(31px,3vw,46px)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#151515]"
              >
                Clear Finances.
                <br />
                <span className="text-[#0B3A5B]">Confident Decisions.</span>
                <br />
                Controlled Growth.
              </h1>

              <p className="mt-6 text-[14.5px] leading-[1.58] text-[#555B61]">
                I help growing businesses replace scattered accounts and reactive compliance with{' '}
                <span className="font-semibold text-[#0B3A5B]">structured systems</span>, accurate
                reporting and{' '}
                <span className="font-semibold text-[#0B3A5B]">clear financial visibility</span>.
              </p>

              <p className="mt-4 text-[14.5px] leading-[1.58] text-[#555B61]">
                From bookkeeping and MIS to cash flow, taxation and{' '}
                <span className="font-semibold text-[#0B3A5B]">CFO support</span>, I help founders
                understand their numbers and make{' '}
                <span className="font-semibold text-[#0B3A5B]">better decisions</span>.
              </p>

              <ProofModule className="mt-8 hidden xl:block" />
            </div>
          </Reveal>

          <Reveal
            direction="up"
            delay={320}
            duration={650}
            distance={14}
            threshold={0.05}
            rootMargin="0px"
            className="order-4 md:order-4 md:col-span-7 xl:hidden"
          >
            <ProofModule />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

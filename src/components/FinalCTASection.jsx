import AuthorityRoadmapVisual from './AuthorityRoadmapVisual'
import Reveal from './Reveal'

function FinalCTASection() {
  return (
    <section
      id="how-it-works"
      className="bg-white px-5 py-[90px] md:px-8 md:py-[100px] xl:px-[56px] xl:py-[110px]"
      aria-labelledby="final-cta-title"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <Reveal direction="up" distance={18} duration={700}>
          <div className="relative overflow-hidden rounded-[28px] border border-[#D8E4EA] bg-[#F5F6F7] md:rounded-[32px]">
            <div className="grid min-h-[430px] items-center lg:grid-cols-[0.95fr_1.05fr]">
              <Reveal
                direction="up"
                delay={80}
                distance={14}
                duration={650}
                className="relative z-10 px-6 py-8 sm:px-8 md:px-10 md:py-12 lg:px-14 lg:py-14 xl:px-16"
              >
                <h2
                  id="final-cta-title"
                  className="max-w-[11ch] text-[clamp(30px,3.4vw,50px)] font-semibold leading-[1.08] tracking-[-0.025em] md:max-w-[13ch]"
                >
                  <span className="block text-[#151515]">Make Your</span>
                  <span className="block text-[#151515]">Finances</span>
                  <span className="block text-[#0B3A5B]">Easier to</span>
                  <span className="block text-[#0B3A5B]">Understand,</span>
                  <span className="block text-[#151515]">
                    Control, and <span className="text-[#0B3A5B]">Use</span>
                  </span>
                </h2>

                <p className="mt-6 max-w-[470px] text-[16px] leading-[1.6] text-[#555B61] md:text-[17px]">
                  Start with a focused review of how your{' '}
                  <span className="font-semibold text-[#0B3A5B]">accounts</span>,{' '}
                  <span className="font-semibold text-[#0B3A5B]">reporting</span>,{' '}
                  <span className="font-semibold text-[#0B3A5B]">cash flow</span> and{' '}
                  <span className="font-semibold text-[#0B3A5B]">compliance</span> work together.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="group inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B3A5B] px-6 py-[14px] text-[15.5px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 sm:w-auto"
                  >
                    <span>Book Your Financial Review</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:text-[#D9A321]">
                      →
                    </span>
                  </a>

                  <div className="flex max-w-[280px] items-start gap-2 text-[13.5px] leading-[1.45] text-[#555B61]">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#D9A321]/50 text-[10px] text-[#D9A321]"
                      aria-hidden="true"
                    >
                      i
                    </span>
                    <p>A clear first step towards stronger financial control.</p>
                  </div>
                </div>
              </Reveal>

              <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden px-5 pb-8 pt-2 md:min-h-[400px] md:px-6 lg:min-h-full lg:justify-end lg:px-0 lg:pb-0 lg:pt-0">
                <div className="relative w-full max-w-[560px] lg:absolute lg:-right-10 lg:top-1/2 lg:w-[560px] lg:-translate-y-1/2 xl:-right-16 xl:w-[600px]">
                  <Reveal direction="right" delay={160} distance={24} duration={750}>
                    <div className="lg:origin-center lg:rotate-[3.5deg]">
                      <AuthorityRoadmapVisual />
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default FinalCTASection

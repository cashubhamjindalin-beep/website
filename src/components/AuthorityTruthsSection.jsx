import { useCallback, useEffect, useRef, useState } from 'react'
import HandDrawnArrow from './HandDrawnArrow'
import CarouselButton from './CarouselButton'
import TruthVisual from './TruthVisual'
import Reveal from './Reveal'

const slides = [
  {
    id: 1,
    eyebrow: 'FINANCE TRUTH 01',
    headline: (
      <>
        Keeping Books Is Not
        <br />
        the Same as Being
        <br />
        in Control
      </>
    ),
    body: (
      <>
        Accounts can be updated without giving founders the{' '}
        <span className="font-semibold text-[#0B3A5B]">visibility needed to act</span>. Recording
        transactions creates history.{' '}
        <span className="font-semibold text-[#0B3A5B]">Structured MIS</span>, cash-flow tracking and
        timely reporting <span className="font-semibold text-[#0B3A5B]">create control</span>.
      </>
    ),
    takeaway: 'Financial control requires more than accurate bookkeeping.',
    leftImage: '/a1left.png',
    rightImage: '/a1right.png',
    leftAlt: 'Financial review workspace showing connected accounts and reporting points',
    rightAlt: 'Business finance summary card on a phone screen',
    summary: null,
  },
  {
    id: 2,
    eyebrow: 'FINANCE TRUTH 02',
    headline: (
      <>
        Compliance Alone Does
        <br />
        Not Create Financial
        <br />
        Clarity
      </>
    ),
    body: (
      <>
        GST, TDS and tax filings may be complete while decisions are still based on{' '}
        <span className="font-semibold text-[#0B3A5B]">scattered or outdated numbers</span>.{' '}
        <span className="font-semibold text-[#0B3A5B]">Compliance protects the business</span>.{' '}
        <span className="font-semibold text-[#0B3A5B]">Clear reporting</span> helps it move forward.
      </>
    ),
    takeaway: 'A compliant business can still lack financial visibility.',
    leftImage: '/a2left.png',
    rightImage: '/a2right.png',
    leftAlt: 'Connected financial-control map linking bookkeeping, MIS, cash flow and compliance',
    rightAlt: 'Verified financial review checklist confirming structured reporting',
    summary: null,
  },
  {
    id: 3,
    eyebrow: 'FINANCE TRUTH 03',
    headline: (
      <>
        Finance Works as a
        <br />
        Connected System
      </>
    ),
    body: (
      <>
        Bookkeeping, MIS, cash flow, payroll, taxation and reporting{' '}
        <span className="font-semibold text-[#0B3A5B]">cannot work in silos</span>. Control improves
        when every process supports{' '}
        <span className="font-semibold text-[#0B3A5B]">one accurate financial view</span>.
      </>
    ),
    takeaway: 'Better decisions come from connected numbers, not isolated reports.',
    leftImage: '/a3left.png',
    rightImage: '/a3right.png',
    leftAlt: 'Business finance and MIS dashboard on a tablet',
    rightAlt: 'Monthly business finance report on a tablet',
    summary: {
      top: 'ONE REPORT',
      middle: 'is not a',
      bottom: 'FINANCIAL SYSTEM',
    },
  },
]

function AuthorityTruthsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const carouselRef = useRef(null)
  const animatingRef = useRef(false)
  const activeSlide = slides[activeIndex]

  const goToSlide = useCallback((nextIndex) => {
    if (animatingRef.current || nextIndex === activeIndex) return

    animatingRef.current = true
    setIsAnimating(true)

    window.setTimeout(() => {
      setActiveIndex(nextIndex)
      setIsAnimating(false)
      animatingRef.current = false
    }, 180)
  }, [activeIndex])

  const goPrev = useCallback(() => {
    const nextIndex = (activeIndex - 1 + slides.length) % slides.length
    goToSlide(nextIndex)
  }, [activeIndex, goToSlide])

  const goNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % slides.length
    goToSlide(nextIndex)
  }, [activeIndex, goToSlide])

  useEffect(() => {
    const node = carouselRef.current
    if (!node) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      }
    }

    node.addEventListener('keydown', onKeyDown)
    return () => node.removeEventListener('keydown', onKeyDown)
  }, [goPrev, goNext])

  const slideNumber = String(activeIndex + 1).padStart(2, '0')

  return (
    <section
      id="finance-truths"
      className="bg-white px-5 pb-[88px] pt-[88px] md:px-8 md:pb-[100px] md:pt-[100px] xl:px-[56px]"
      aria-labelledby="authority-truths-title"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <Reveal direction="up" distance={16} duration={650} className="relative mx-auto max-w-[760px] text-center">
          <HandDrawnArrow side="left" />
          <HandDrawnArrow side="right" />

          <p className="text-[13.5px] font-medium tracking-[0.08em] text-[#8A8A8A]">
            [ Did you know? ]
          </p>

          <h2
            id="authority-truths-title"
            className="mt-5 text-[clamp(30px,4vw,52px)] font-semibold leading-[1.12] tracking-[-0.025em]"
          >
            <span className="block text-[#151515]">3 Misunderstood</span>
            <span className="block text-[#0B3A5B]">Business Finance Truths</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={120} distance={18} duration={700}>
          <div
            ref={carouselRef}
            tabIndex={0}
            className="mt-14 rounded-[28px] border border-[#E8E8E8] bg-[#F5F6F7] shadow-[0_8px_28px_rgba(10,10,10,0.03)] outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 md:mt-16 lg:mt-[68px]"
            aria-roledescription="carousel"
            aria-label="Business Finance Truths"
          >
            <div
              className={`truth-slide grid min-h-[420px] gap-0 p-5 md:p-7 lg:grid-cols-[0.95fr_1fr_0.72fr] lg:gap-0 lg:p-8 xl:p-9 ${
                isAnimating ? 'is-leaving' : 'is-active'
              }`}
              aria-live="polite"
            >
              <div className="order-1 lg:pr-6">
                {activeSlide.leftImage ? (
                  <div className="h-full overflow-hidden rounded-[20px]">
                    <img
                      src={activeSlide.leftImage}
                      alt={activeSlide.leftAlt}
                      className="h-full min-h-[280px] w-full object-cover object-center lg:min-h-[380px]"
                    />
                  </div>
                ) : (
                  <TruthVisual slideId={activeSlide.id} />
                )}
              </div>

              <div className="order-2 mt-6 border-[#E7E7E7] md:mt-7 lg:mt-0 lg:border-l lg:px-7 xl:px-8">
                <p className="text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#D9A321]">
                  {activeSlide.eyebrow}
                </p>
                <h3 className="mt-3 max-w-[18ch] text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#151515]">
                  {activeSlide.headline}
                </h3>
                <p className="mt-5 max-w-[42ch] text-[15.5px] leading-[1.65] text-[#555B61] md:text-[16px]">
                  {activeSlide.body}
                </p>
                <div className="mt-6 border-l-[3px] border-[#D9A321] bg-[#EEF3F6] px-4 py-3">
                  <p className="text-[15px] font-medium leading-[1.5] text-[#151515]">
                    {activeSlide.takeaway}
                  </p>
                </div>
              </div>

              <div className="order-3 mt-6 lg:mt-0 lg:border-l lg:border-[#E7E7E7] lg:pl-7 xl:pl-8">
                {activeSlide.rightImage ? (
                  <div className="h-full overflow-hidden rounded-[20px]">
                    <img
                      src={activeSlide.rightImage}
                      alt={activeSlide.rightAlt}
                      className="h-full min-h-[280px] w-full object-cover object-center lg:min-h-[380px]"
                    />
                  </div>
                ) : (
                  <div className="flex h-full min-h-[180px] flex-col justify-center rounded-[20px] border border-[#E7E7E7] bg-white px-5 py-6 md:px-6">
                    <span className="mb-4 text-[28px] leading-none text-[#E8D6A8]" aria-hidden="true">
                      ”
                    </span>
                    <p className="text-[clamp(22px,2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#151515]">
                      {activeSlide.summary.top}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.5] text-[#555B61]">
                      {activeSlide.summary.middle}
                    </p>
                    <p className="mt-3 text-[clamp(22px,2vw,28px)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0B3A5B]">
                      {activeSlide.summary.bottom}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-5 border-t border-[#E5E5E5] px-5 py-6 md:flex-row md:items-center md:justify-between md:px-7 md:py-7 lg:px-8 xl:px-9">
              <p className="max-w-[430px] text-[14.5px] leading-[1.55] text-[#555B61] md:text-[15.5px]">
                Build a finance system that is easier to understand, control, and trust.
              </p>

              <div className="flex items-center gap-3 self-end md:self-auto">
                <p className="mr-1 text-[14px] font-medium tracking-[0.04em]" aria-live="polite">
                  <span className="text-[#0B3A5B]">{slideNumber}</span>
                  <span className="text-[#555B61]"> / 03</span>
                </p>
                <CarouselButton
                  direction="prev"
                  onClick={goPrev}
                  label="Previous finance truth"
                  tone="navy"
                />
                <CarouselButton
                  direction="next"
                  onClick={goNext}
                  label="Next finance truth"
                  tone="navy"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AuthorityTruthsSection

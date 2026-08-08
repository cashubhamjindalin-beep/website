import { useCallback, useEffect, useRef, useState } from 'react'
import CarouselButton from './CarouselButton'
import PerspectiveSlide from './PerspectiveSlide'
import Reveal from './Reveal'

// TODO: Replace placeholder testimonials with approved client testimonials before launch.
// Do not represent these slides in Review / AggregateRating structured data.
const slides = [
  {
    id: 1,
    name: 'Amit Mehra',
    role: 'Founder, Meridian Components',
    heading: 'We finally have numbers we can use to make decisions.',
    body: 'Our accounts were being maintained, but we lacked a clear monthly view of cash flow, receivables and working capital. The structured MIS process gave us a far more useful picture of the business.',
    highlight: 'The numbers now support decisions, not just filings.',
    image: '/testimonials/amit-mehra.svg',
    isPlaceholder: true,
    sampleTestimonial: true,
    replaceBeforeLaunch: true,
  },
  {
    id: 2,
    name: 'Neha Kapoor',
    role: 'Co-founder, Northlane Services',
    heading: 'Our finance process is now structured, clear and far easier to manage.',
    body: 'Documents, bookkeeping and monthly reconciliations were previously spread across different people and files. Bringing them into one organised process gave our team better control and fewer follow-ups.',
    highlight: 'We spend less time searching for information and more time using it.',
    image: '/testimonials/neha-kapoor.svg',
    isPlaceholder: true,
    sampleTestimonial: true,
    replaceBeforeLaunch: true,
  },
  {
    id: 3,
    name: 'Rohan Malhotra',
    role: 'Director, Crestline Traders',
    heading: 'Compliance feels more controlled when someone sees the wider picture.',
    body: 'Instead of dealing with GST, reconciliations and documentation only at filing time, we now follow a more organised review process. Issues are identified earlier and the business remains better prepared.',
    highlight: 'The approach is practical, responsive and preventive.',
    image: '/testimonials/rohan-malhotra.svg',
    isPlaceholder: true,
    sampleTestimonial: true,
    replaceBeforeLaunch: true,
  },
]

const badgeLetters = [
  { letter: 'J', label: 'JASJ', bg: 'bg-[#EEF3F6]' },
  { letter: 'A', label: 'Accessible', bg: 'bg-white' },
  { letter: 'S', label: 'Approachable', bg: 'bg-[#F1F1F1]' },
  { letter: 'J', label: 'Accountable', bg: 'bg-[#EEF3F6]' },
]

function PerspectiveSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const carouselRef = useRef(null)
  const animatingRef = useRef(false)
  const activeSlide = slides[activeIndex]

  const goToSlide = useCallback(
    (nextIndex) => {
      if (animatingRef.current || nextIndex === activeIndex) return

      animatingRef.current = true
      setIsAnimating(true)

      window.setTimeout(() => {
        setActiveIndex(nextIndex)
        setIsAnimating(false)
        animatingRef.current = false
      }, 180)
    },
    [activeIndex],
  )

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
      id="client-experience"
      className="bg-white px-5 py-[100px] md:px-8 md:py-[110px] xl:px-[56px] xl:py-[120px]"
      aria-labelledby="client-experience-title"
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-10 lg:grid-cols-[0.72fr_1.9fr] lg:gap-12 xl:gap-14">
        <Reveal direction="up" distance={16} duration={650} className="flex h-full max-w-[360px] flex-col">
          <p className="text-[12.5px] font-medium tracking-[0.08em] text-[#8A8A8A]">
            [ Client Experience ]
          </p>

          <h2
            id="client-experience-title"
            className="mt-4 text-[clamp(30px,3.5vw,52px)] font-semibold leading-[1.06] tracking-[-0.025em]"
          >
            <span className="block text-[#151515]">What Better</span>
            <span className="block text-[#0B3A5B]">Financial</span>
            <span className="block text-[#0B3A5B]">Control</span>
            <span className="block text-[#151515]">Feels Like</span>
          </h2>

          <div className="mt-8 flex items-center gap-4 lg:mt-auto lg:pt-16">
            <div className="flex items-center" aria-hidden="true">
              {badgeLetters.map((badge, index) => (
                <span
                  key={`${badge.letter}-${index}`}
                  title={badge.label}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E6E6] text-[13px] font-medium text-[#555B61] ${badge.bg} ${
                    index === 0 ? '' : '-ml-2.5'
                  }`}
                >
                  {badge.letter}
                </span>
              ))}
            </div>

            <div>
              <p className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-[#151515]">
                JASJ & Associates
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.45] text-[#8A8A8A]">
                Accessible · Approachable · Accountable
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" delay={120} distance={18} duration={700}>
          <div
            ref={carouselRef}
            tabIndex={0}
            className="relative min-h-[500px] rounded-[30px] border border-[#D8E4EA] bg-[#F5F6F7] p-6 shadow-[0_8px_28px_rgba(10,10,10,0.03)] outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 md:min-h-[520px] md:p-8 lg:p-10"
            aria-roledescription="carousel"
            aria-label="Client experience testimonials"
          >
            <PerspectiveSlide slide={activeSlide} isAnimating={isAnimating} />

            <div className="mt-8 flex items-center justify-between border-t border-[#E5E5E5] pt-6">
              <p className="text-[14px] font-medium tracking-[0.04em]" aria-live="polite">
                <span className="text-[#0B3A5B]">{slideNumber}</span>
                <span className="text-[#555B61]"> / 0{slides.length}</span>
              </p>

              <div className="flex items-center gap-3">
                <CarouselButton
                  direction="prev"
                  onClick={goPrev}
                  label="Previous client testimonial"
                  tone="navy"
                />
                <CarouselButton
                  direction="next"
                  onClick={goNext}
                  label="Next client testimonial"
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

export default PerspectiveSection

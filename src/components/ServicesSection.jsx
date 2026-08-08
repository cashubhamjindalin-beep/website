import ServiceCard from './ServiceCard'
import Reveal from './Reveal'
import StaggerGroup from './StaggerGroup'

const services = [
  {
    icon: 'dashboard',
    title: 'Virtual CFO & MIS',
    description:
      'Gain clear monthly numbers, cash-flow visibility and decision support without building a full in-house finance team.',
    cta: 'Explore CFO Support →',
    href: '#virtual-cfo',
    featured: true,
  },
  {
    icon: 'accounting',
    title: (
      <>
        Digital Accounting
        <br />
        Systems
      </>
    ),
    titleKey: 'Digital Accounting Systems',
    description:
      'Structure bookkeeping, documents, reconciliations and monthly closing into one reliable, cloud-enabled process.',
    cta: 'Build Your System →',
    href: '#digital-accounting',
  },
  {
    icon: 'compliance',
    title: (
      <>
        GST, Tax &
        <br />
        Compliance
      </>
    ),
    titleKey: 'GST, Tax & Compliance',
    description:
      'Manage filings, reconciliations and documentation with a preventive approach that reduces gaps, mismatches and notices.',
    cta: 'Strengthen Compliance →',
    href: '#gst-taxation',
  },
  {
    icon: 'advisory',
    title: (
      <>
        Audit & Business
        <br />
        Advisory
      </>
    ),
    titleKey: 'Audit & Business Advisory',
    description:
      'Strengthen controls, finance projects and business decisions through practical audit and commercially focused advisory.',
    cta: 'Explore Advisory →',
    href: '#audit-assurance',
  },
]

function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white px-5 py-[100px] md:px-8 md:py-[110px] xl:px-[56px] xl:py-[120px]"
      aria-labelledby="services-title"
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-10 lg:grid-cols-[0.75fr_1.8fr] lg:gap-14 xl:gap-16">
        <Reveal direction="up" distance={16} duration={650} className="max-w-[360px]">
          <p className="text-[12.5px] font-medium tracking-[0.08em] text-[#8A8A8A]">[ Services ]</p>

          <h2
            id="services-title"
            className="mt-4 text-[clamp(32px,3.2vw,46px)] font-semibold leading-[1.05] tracking-[-0.025em]"
          >
            <span className="block text-[#151515]">Strategic</span>
            <span className="block text-[#151515]">Finance for</span>
            <span className="block text-[#0B3A5B]">Clearer Business</span>
            <span className="block text-[#0B3A5B]">Control</span>
          </h2>

          <p className="mt-6 max-w-[320px] text-[15.5px] leading-[1.6] text-[#555B61] md:text-[16px]">
            Connect accounting, reporting, cash flow and compliance into one reliable financial
            system.
          </p>

          <div className="mt-7 flex items-start gap-3">
            <span className="mt-1 h-8 w-px bg-[#D9A321]" aria-hidden="true" />
            <p className="max-w-[240px] text-[13px] leading-[1.5] text-[#8A8A8A]">
              From daily accounts to long-term financial guidance.
            </p>
          </div>
        </Reveal>

        <StaggerGroup
          stagger={100}
          direction="up"
          distance={16}
          duration={650}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[18px] lg:gap-5"
          itemClassName="h-full"
        >
          {services.map((service) => (
            <ServiceCard key={service.titleKey || service.title} {...service} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}

export default ServicesSection

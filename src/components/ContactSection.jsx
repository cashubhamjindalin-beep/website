import { useId, useState } from 'react'
import Reveal from './Reveal'
import StaggerGroup from './StaggerGroup'
import { siteConfig } from '../config/siteConfig'

const initialValues = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  businessType: '',
  service: '',
  message: '',
  preferredContact: 'Email',
  consent: false,
  website: '', // honeypot
}

const businessTypeOptions = [
  'Growing SME',
  'Startup',
  'Manufacturer',
  'Trader or Distributor',
  'Service Business',
  'Professional Firm',
  'Franchise Business',
  'Other',
]

const serviceOptions = [
  'Virtual CFO & MIS',
  'Digital Accounting & Bookkeeping',
  'Cash Flow & Working Capital',
  'GST, Tax & Compliance',
  'Audit & Assurance',
  'Project Finance',
  'Startup or Business Advisory',
  'Not sure yet',
]

function EnvelopeIcon() {
  return (
    <svg className="h-4 w-4 text-[#0B3A5B]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="3" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 4.5L8 9l5.5-4.5" stroke="#D9A321" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 text-[#0B3A5B]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 2.5h2l1 3-1.5 1.5a8 8 0 003.5 3.5L11 9.5l3 1v2a1.5 1.5 0 01-1.5 1.5A10.5 10.5 0 013 4A1.5 1.5 0 014.5 2.5z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="3.5" r="1" fill="#D9A321" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg className="h-4 w-4 text-[#0B3A5B]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 14s4.5-3.6 4.5-7A4.5 4.5 0 008 2.5 4.5 4.5 0 003.5 7c0 3.4 4.5 7 4.5 7z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="7" r="1.4" stroke="#D9A321" strokeWidth="1.2" />
    </svg>
  )
}

function InfoIcon({ className = 'text-[#D9A321]' }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-semibold leading-none ${className}`}
      aria-hidden="true"
    >
      i
    </span>
  )
}

function fieldClass(hasError) {
  return `mt-1.5 w-full rounded-[13px] border bg-white px-4 py-[13px] text-[14.5px] text-[#151515] outline-none transition placeholder:text-[#8A8A8A] focus:ring-2 focus:ring-[#0B3A5B]/20 ${
    hasError
      ? 'border-[#B54747] focus:border-[#B54747]'
      : 'border-[#D8E4EA] focus:border-[#0B3A5B]'
  }`
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.businessName.trim()) errors.businessName = 'Please enter your business name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  const digits = values.phone.replace(/\D/g, '')
  if (digits.length < 10) errors.phone = 'Please enter a valid phone number.'
  if (!values.businessType) errors.businessType = 'Select your business type.'
  if (!values.service) errors.service = 'Select the area you need help with.'
  if (!values.message.trim()) {
    errors.message = 'Please tell us briefly what you would like to improve.'
  }
  if (!values.consent) errors.consent = 'Please confirm that we may contact you.'
  return errors
}

function ContactRow({ icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8E4EA] bg-white">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8A]">{label}</p>
        <div className="mt-0.5 text-[14.5px] font-medium leading-[1.4] text-[#151515]">{children}</div>
      </div>
    </div>
  )
}

function TrustStrip({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <div className="flex -space-x-1.5">
        {['Clear', 'Confidential', 'Practical'].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#D8E4EA] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#555B61]"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="text-[13px] leading-[1.4] text-[#8A8A8A]">Business-focused financial guidance</p>
    </div>
  )
}

function ContactSection() {
  const formId = useId()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const updateField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (statusMessage) setStatusMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    // Honeypot: silently ignore bot submissions
    if (values.website) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // TODO: Connect contact form to a secure backend or form service before launch.
    setStatusMessage('pending-config')
  }

  const errId = (field) => `${formId}-${field}-error`

  return (
    <section
      id="contact"
      className="bg-white px-5 py-[90px] md:px-8 md:py-[100px] xl:px-[56px] xl:py-[110px]"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <Reveal direction="up" distance={18} duration={700}>
          <div className="rounded-[28px] border border-[#D8E4EA] bg-[#F5F6F7] p-6 shadow-[0_8px_28px_rgba(10,10,10,0.03)] md:rounded-[32px] md:p-10 lg:p-12 xl:p-14">
            <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-12 xl:gap-16">
              <Reveal direction="up" delay={60} distance={14} duration={650} className="min-w-0">
                <p className="text-[12.5px] font-medium tracking-[0.08em] text-[#8A8A8A]">
                  [ Start a Conversation ]
                </p>

                <h2
                  id="contact-title"
                  className="mt-4 text-[clamp(30px,3.2vw,46px)] font-semibold leading-[1.08] tracking-[-0.025em]"
                >
                  <span className="block text-[#151515]">Let’s Bring</span>
                  <span className="block text-[#151515]">
                    <span className="relative inline-block text-[#0B3A5B]">
                      Clarity
                      <svg
                        className="pointer-events-none absolute -bottom-1 left-0 w-full"
                        viewBox="0 0 120 8"
                        fill="none"
                        aria-hidden="true"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M2 5c28-4 58-4 88 0 10 1.5 20 2 28 1"
                          stroke="#D9A321"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>{' '}
                    to Your
                  </span>
                  <span className="block text-[#151515]">Business Finances</span>
                </h2>

                <p className="mt-6 max-w-[420px] text-[15.5px] leading-[1.6] text-[#555B61] md:text-[16px]">
                  Share what currently feels unclear—
                  <span className="font-semibold text-[#0B3A5B]">accounting</span>,{' '}
                  <span className="font-semibold text-[#0B3A5B]">cash flow</span>,{' '}
                  <span className="font-semibold text-[#0B3A5B]">reporting</span>, taxation or{' '}
                  <span className="font-semibold text-[#0B3A5B]">compliance</span>
                  —and we’ll identify the most practical next step.
                </p>

                <div className="mt-8 flex items-start gap-3">
                  <span className="mt-1 h-10 w-px shrink-0 bg-[#D9A321]" aria-hidden="true" />
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#151515]">What happens next</p>
                    <p className="mt-1.5 max-w-[340px] text-[13.5px] leading-[1.55] text-[#555B61]">
                      Your enquiry will be reviewed personally, followed by a short conversation to
                      understand your current setup and priorities.
                    </p>
                  </div>
                </div>

                <StaggerGroup
                  stagger={80}
                  direction="up"
                  distance={10}
                  duration={550}
                  className="mt-9 space-y-5"
                >
                  <ContactRow icon={<EnvelopeIcon />} label="Email">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="transition-colors duration-300 hover:text-[#0B3A5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
                    >
                      {siteConfig.email}
                    </a>
                  </ContactRow>
                  <ContactRow icon={<PhoneIcon />} label="Call">
                    <a
                      href={`tel:${siteConfig.phoneInternational}`}
                      className="transition-colors duration-300 hover:text-[#0B3A5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </ContactRow>
                  <ContactRow icon={<PinIcon />} label="Offices">
                    <span>{siteConfig.locations.join(' · ')}</span>
                  </ContactRow>
                </StaggerGroup>

                <TrustStrip className="mt-10 hidden lg:flex" />
              </Reveal>

              <Reveal direction="up" delay={140} distance={16} duration={700} className="min-w-0">
                <div className="rounded-[26px] border border-[#D8E4EA] bg-white p-5 shadow-[0_8px_22px_rgba(11,58,91,0.04)] sm:p-7 md:p-8">
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#151515] md:text-[21px]">
                    Tell me about your business
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#555B61]">
                    A few details will help make the first conversation more useful.
                  </p>

                  <form className="mt-7" onSubmit={handleSubmit} noValidate>
                    <div
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                      aria-hidden="true"
                    >
                      <label htmlFor={`${formId}-website`}>Website</label>
                      <input
                        id={`${formId}-website`}
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={updateField('website')}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor={`${formId}-name`} className="text-[13.5px] font-medium text-[#151515]">
                          Your name
                        </label>
                        <input
                          id={`${formId}-name`}
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          placeholder="Enter your full name"
                          value={values.name}
                          onChange={updateField('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? errId('name') : undefined}
                          className={fieldClass(errors.name)}
                        />
                        {errors.name && (
                          <p id={errId('name')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`${formId}-businessName`}
                          className="text-[13.5px] font-medium text-[#151515]"
                        >
                          Business name
                        </label>
                        <input
                          id={`${formId}-businessName`}
                          name="businessName"
                          type="text"
                          autoComplete="organization"
                          required
                          placeholder="Company or firm name"
                          value={values.businessName}
                          onChange={updateField('businessName')}
                          aria-invalid={Boolean(errors.businessName)}
                          aria-describedby={errors.businessName ? errId('businessName') : undefined}
                          className={fieldClass(errors.businessName)}
                        />
                        {errors.businessName && (
                          <p id={errId('businessName')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.businessName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`${formId}-email`} className="text-[13.5px] font-medium text-[#151515]">
                          Work email
                        </label>
                        <input
                          id={`${formId}-email`}
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          placeholder="name@company.com"
                          value={values.email}
                          onChange={updateField('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? errId('email') : undefined}
                          className={fieldClass(errors.email)}
                        />
                        {errors.email && (
                          <p id={errId('email')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`${formId}-phone`} className="text-[13.5px] font-medium text-[#151515]">
                          Phone number
                        </label>
                        <input
                          id={`${formId}-phone`}
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          placeholder="+91"
                          value={values.phone}
                          onChange={updateField('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? errId('phone') : undefined}
                          className={fieldClass(errors.phone)}
                        />
                        {errors.phone && (
                          <p id={errId('phone')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`${formId}-businessType`}
                          className="text-[13.5px] font-medium text-[#151515]"
                        >
                          Business type
                        </label>
                        <select
                          id={`${formId}-businessType`}
                          name="businessType"
                          required
                          value={values.businessType}
                          onChange={updateField('businessType')}
                          aria-invalid={Boolean(errors.businessType)}
                          aria-describedby={errors.businessType ? errId('businessType') : undefined}
                          className={`${fieldClass(errors.businessType)} appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22%3E%3Cpath d=%22M1 1.5l5 5 5-5%22 stroke=%22%23555B61%22 stroke-width=%221.4%22 stroke-linecap=%22round%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10`}
                        >
                          <option value="" disabled>
                            Select your business type
                          </option>
                          {businessTypeOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.businessType && (
                          <p id={errId('businessType')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.businessType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`${formId}-service`} className="text-[13.5px] font-medium text-[#151515]">
                          What do you need help with?
                        </label>
                        <select
                          id={`${formId}-service`}
                          name="service"
                          required
                          value={values.service}
                          onChange={updateField('service')}
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={errors.service ? errId('service') : undefined}
                          className={`${fieldClass(errors.service)} appearance-none bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22%3E%3Cpath d=%22M1 1.5l5 5 5-5%22 stroke=%22%23555B61%22 stroke-width=%221.4%22 stroke-linecap=%22round%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10`}
                        >
                          <option value="" disabled>
                            Select an area
                          </option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p id={errId('service')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                            {errors.service}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor={`${formId}-message`} className="text-[13.5px] font-medium text-[#151515]">
                        What would you like to improve?
                      </label>
                      <textarea
                        id={`${formId}-message`}
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us what currently feels unclear, unstructured or difficult to manage."
                        value={values.message}
                        onChange={updateField('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={`${formId}-message-help${errors.message ? ` ${errId('message')}` : ''}`}
                        className={`${fieldClass(errors.message)} min-h-[120px] resize-y`}
                      />
                      <p
                        id={`${formId}-message-help`}
                        className="mt-2 flex items-start gap-2 text-[12.5px] leading-[1.45] text-[#8A8A8A]"
                      >
                        <InfoIcon />
                        <span>
                          Please avoid sharing passwords, OTPs or highly sensitive financial records
                          here.
                        </span>
                      </p>
                      {errors.message && (
                        <p id={errId('message')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <fieldset className="mt-6">
                      <legend className="text-[13.5px] font-medium text-[#151515]">
                        Preferred way to connect
                      </legend>
                      <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup">
                        {['Phone', 'Email'].map((option) => {
                          const active = values.preferredContact === option
                          return (
                            <label
                              key={option}
                              className={`inline-flex cursor-pointer items-center rounded-full px-4 py-2.5 text-[13.5px] font-medium transition-colors duration-200 focus-within:ring-2 focus-within:ring-[#0B3A5B] focus-within:ring-offset-2 ${
                                active
                                  ? 'bg-[#0B3A5B] text-white'
                                  : 'bg-[#EEF3F6] text-[#555B61] hover:text-[#0B3A5B]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="preferredContact"
                                value={option}
                                checked={active}
                                onChange={updateField('preferredContact')}
                                className="sr-only"
                              />
                              {option}
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>

                    <div className="mt-6">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={values.consent}
                          onChange={updateField('consent')}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? errId('consent') : undefined}
                          className="mt-1 h-4 w-4 shrink-0 rounded border-[#D8E4EA] text-[#0B3A5B] accent-[#0B3A5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
                        />
                        <span className="text-[13px] leading-[1.55] text-[#555B61]">
                          I agree to be contacted regarding my enquiry and understand that submitting
                          this form does not create a professional engagement.
                        </span>
                      </label>
                      {errors.consent && (
                        <p id={errId('consent')} className="mt-1.5 text-[12.5px] text-[#B54747]">
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0B3A5B] px-7 py-[15px] text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#082A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2 sm:w-auto"
                      >
                        <span>Request a Financial Review</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:text-[#D9A321]">
                          →
                        </span>
                      </button>

                      <div className="flex max-w-[260px] items-start gap-2 text-[13px] leading-[1.45] text-[#555B61]">
                        <InfoIcon />
                        <p>No obligation. Just a focused first conversation.</p>
                      </div>
                    </div>

                    <div className="mt-4 min-h-[24px]" aria-live="polite">
                      {statusMessage === 'pending-config' && (
                        <p className="text-[13.5px] leading-[1.55] text-[#555B61]">
                          Online enquiry submission is being configured. Please contact Shubham
                          directly at{' '}
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="font-semibold text-[#0B3A5B] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A5B] focus-visible:ring-offset-2"
                          >
                            {siteConfig.email}
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </form>
                </div>
              </Reveal>

              <TrustStrip className="lg:hidden" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactSection

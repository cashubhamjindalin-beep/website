/**
 * Central site configuration for CA Shubham Jindal.
 * Used for metadata, structured data, and shared contact details.
 *
 * Stack: single-page Vite + React (no React Router / Next.js).
 */

function normalizeSiteUrl(raw) {
  if (!raw || typeof raw !== 'string') return ''
  const trimmed = raw.trim()
  if (!trimmed) return ''
  return trimmed.replace(/\/+$/, '')
}

// TODO: Configure final production domain before launch.
// Set VITE_SITE_URL in `.env` or `.env.production` (no trailing slash).
const siteUrl = normalizeSiteUrl(import.meta.env?.VITE_SITE_URL)

// TODO: Replace with verified LinkedIn / professional profile URL before launch.
const linkedInUrl = ''

// TODO: Add a 1200×630 Open Graph image for CA Shubham Jindal before launch.
// Preferred path: /images/ca-shubham-jindal-og.jpg
// Visual direction: professional portrait, deep navy / warm-gold treatment, minimal text
// (e.g. “CA Shubham Jindal” / “Chartered Accountant & CFO Advisor”). No fake logos or stats.
const socialImagePath = '/images/ca-shubham-jindal-og.jpg'
const socialImageAvailable = false

export const siteConfig = {
  name: 'CA Shubham Jindal',
  siteName: 'CA Shubham Jindal',
  personName: 'Shubham Jindal',
  professionalName: 'CA Shubham Jindal',
  honorificPrefix: 'CA',
  professionalTitle: 'Chartered Accountant & CFO Advisor',
  firmName: 'JASJ & Associates',
  firmRole: 'Founder Partner',
  firmRoleFull: 'Founder Partner, JASJ & Associates',
  foundingDate: '2019',

  title: 'CA Shubham Jindal | Virtual CFO, GST & Business Advisory',
  description:
    'CA Shubham Jindal helps SMEs and growing businesses with Virtual CFO, MIS, digital accounting, GST, taxation, audit and business advisory through JASJ & Associates.',

  ogTitle: 'CA Shubham Jindal | Chartered Accountant & CFO Advisor',
  ogDescription:
    'Structured accounting, MIS, cash-flow visibility, GST, taxation, audit and Virtual CFO support for growing businesses.',

  twitterTitle: 'CA Shubham Jindal | Chartered Accountant & CFO Advisor',
  twitterDescription:
    'Virtual CFO, MIS, digital accounting, GST, taxation, audit and financial advisory for growing businesses.',

  email: 'cashubhamjindal96@gmail.com',
  phone: '+919530700678',
  phoneInternational: '+919530700678',
  phoneDisplay: '+91 95307 00678',

  locations: ['Patiala, Punjab', 'Panchkula, Haryana'],
  areaServed: ['Patiala, Punjab', 'Panchkula, Haryana', 'India'],

  themeColor: '#082A43',
  themeColour: '#082A43',
  backgroundColour: '#FFFFFF',
  locale: 'en_IN',
  language: 'en-IN',

  siteUrl,
  linkedInUrl,
  socialImagePath,
  socialImageAvailable,
  socialImageAlt: 'CA Shubham Jindal — Chartered Accountant and CFO Advisor',
  socialImageWidth: 1200,
  socialImageHeight: 630,

  knowsAbout: [
    'Virtual CFO Services',
    'Management Information Systems',
    'Digital Accounting',
    'Bookkeeping',
    'Cash Flow Planning',
    'Working Capital Management',
    'GST',
    'Direct Taxation',
    'Audit and Assurance',
    'Project Finance',
    'Business Advisory',
    'IND AS',
    'US GAAP',
  ],

  serviceTypes: [
    'Virtual CFO and MIS',
    'Digital Accounting Systems',
    'Accounting and Bookkeeping',
    'GST and Taxation',
    'Audit and Assurance',
    'Project Finance',
    'Startup Advisory',
    'Business Advisory',
  ],
}

export function getAbsoluteUrl(path = '/') {
  if (!siteConfig.siteUrl) return ''
  if (!path || path === '/') return siteConfig.siteUrl
  return `${siteConfig.siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

export function getSocialImageUrl() {
  if (!siteConfig.socialImageAvailable || !siteConfig.siteUrl) return ''
  return getAbsoluteUrl(siteConfig.socialImagePath)
}

export function buildJsonLd() {
  const { siteUrl: url } = siteConfig
  const websiteId = url ? `${url}/#website` : undefined
  const personId = url ? `${url}/#shubham-jindal` : undefined
  const organizationId = url ? `${url}/#jasj-associates` : undefined

  const contactPoint = {
    '@type': 'ContactPoint',
    telephone: siteConfig.phone,
    email: siteConfig.email,
    contactType: 'customer service',
    areaServed: 'IN',
  }

  const website = {
    '@type': 'WebSite',
    ...(websiteId ? { '@id': websiteId } : {}),
    name: siteConfig.name,
    ...(url ? { url } : {}),
    description:
      'Personal-brand website of CA Shubham Jindal, Chartered Accountant, CFO Advisor and Founder Partner at JASJ & Associates.',
    ...(organizationId ? { publisher: { '@id': organizationId } } : {}),
    inLanguage: siteConfig.language,
  }

  const person = {
    '@type': 'Person',
    ...(personId ? { '@id': personId } : {}),
    name: siteConfig.personName,
    honorificPrefix: siteConfig.honorificPrefix,
    jobTitle: siteConfig.professionalTitle,
    email: `mailto:${siteConfig.email}`,
    telephone: siteConfig.phone,
    description:
      'Chartered Accountant and CFO Advisor helping growing businesses with structured accounting, MIS, cash-flow visibility, taxation, compliance and business advisory.',
    knowsAbout: siteConfig.knowsAbout,
    ...(organizationId
      ? { worksFor: { '@id': organizationId } }
      : {
          worksFor: {
            '@type': 'AccountingService',
            name: siteConfig.firmName,
          },
        }),
    ...(siteConfig.linkedInUrl ? { sameAs: [siteConfig.linkedInUrl] } : {}),
  }

  const organization = {
    '@type': 'AccountingService',
    ...(organizationId ? { '@id': organizationId } : {}),
    name: siteConfig.firmName,
    foundingDate: siteConfig.foundingDate,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description:
      'JASJ & Associates is a Chartered Accountancy firm providing accounting, taxation, GST, audit, Virtual CFO, project finance and business advisory services.',
    ...(personId
      ? { founder: { '@id': personId } }
      : {
          founder: {
            '@type': 'Person',
            name: siteConfig.personName,
            honorificPrefix: siteConfig.honorificPrefix,
          },
        }),
    areaServed: siteConfig.areaServed,
    serviceType: siteConfig.serviceTypes,
    contactPoint,
    ...(url ? { url } : {}),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [website, person, organization],
  }
}

export default siteConfig

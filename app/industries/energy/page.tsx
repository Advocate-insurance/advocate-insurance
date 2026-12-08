import type { Metadata } from 'next'
import { CldImage } from 'next-cloudinary'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PageHero } from '@/components/sections/PageHero'

export const metadata: Metadata = {
  title: 'Energy Risk Advisory',
  description:
    'Structured risk advisory, insurance placement, and claims advocacy for upstream, midstream, downstream, and power generation operations.',
}

const keyRiskExposures = [
  'Well control & blowout',
  'Fire and explosion',
  'Machinery breakdown',
  'Property damage',
  'Business interruption',
  'Pipeline liability',
  'Environmental liability',
  'Third-party liability',
  'Political risks',
  'Cargo/transit risks',
]

const coverageSegments = [
  {
    title: 'Upstream',
    items: [
      'Control of Well',
      'Blowout & Cratering',
      'Offshore Property',
      'Mobile Drilling Units',
      'Hull & Machinery',
      'Protection & Indemnity',
      'Third-Party Liability',
    ],
  },
  {
    title: 'Midstream',
    items: [
      'Pipelines',
      'Storage Facilities',
      'Product Transit',
      'Terminal Operations',
      'Property Damage',
      'Machinery Breakdown',
      'Business Interruption',
    ],
  },
  {
    title: 'Downstream',
    items: [
      'Refineries',
      'Petrochemical Plants',
      'Tank Farms',
      'Distribution Facilities',
      'Product Contamination',
      'Public & Products Liab.',
      'Environmental Liability',
    ],
  },
  {
    title: 'Power Generation',
    items: [
      'Conventional Plants',
      'Independent Power (IPP)',
      'Gas Turbine Operations',
      'Transmission Infra.',
      'Machinery Breakdown',
      'Delay in Start-Up',
      'Business Interruption',
    ],
  },
]

const clientReasons = [
  'Specialist energy sector expertise',
  'Structured risk advisory',
  'Access to local and international insurance markets',
  'Regulatory compliance support',
  'Contract and lease review advisory',
  'Dedicated claims advocacy',
]

export default function EnergyPage() {
  return (
    <>
      <PageHero
        eyebrow="ENERGY RISK ADVISORY"
        title={
          <>
            Protecting Capital Projects and
            <br />
            Long-Term Energy Assets
          </>
        }
        description="Advocate provides specialist risk advisory, insurance placement, and claims advocacy for upstream, midstream, downstream, and power generation operations. We help energy companies protect critical assets, manage operational risks, and access specialist insurance capacity from local and international markets."
        ctaLabel="Discuss Your Industry Risks"
        ctaTo="/contact"
        image="advocate-insurance/energy-hero"
        titleClassName="mt-4 text-2xl font-normal leading-[1.15] md:text-4xl lg:text-5xl"
        descriptionClassName="mt-6 text-xs leading-relaxed text-white/80 md:text-sm max-w-2xl"
      />

      {/* SECTOR OVERVIEW */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="eyebrow">SECTOR OVERVIEW</p>
            <h2 className="mt-3 text-2xl leading-tight text-navy md:text-3xl lg:text-4xl">
              Specialist Risk
              <br />
              Solutions Across the
              <br />
              Energy Value Chain
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xs leading-relaxed text-muted-foreground md:text-sm md:pt-8">
              Energy operations involve complex, high-value assets and significant operational risks.
              From exploration and production to pipelines, refineries, terminals, and power
              generation facilities, organisations require insurance programmes that are technically
              sound and aligned with their operational exposures.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ENERGY RISK PROFILE */}
      <section className="relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="absolute inset-0 -z-10">
          <CldImage
            src="advocate-insurance/risk-profile-bg"
            alt="Energy facility at dusk"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0A1628]/85" />
        </div>
        <div className="container-page">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">ENERGY RISK PROFILE</p>
            <h2 className="mt-3 text-2xl text-white md:text-4xl">
              Understanding Your Risk Environment
            </h2>
          </FadeIn>

          <div className="mx-auto mt-12 grid max-w-4xl gap-10 sm:grid-cols-2 lg:gap-16">
            <FadeIn delay={0.1}>
              <h3 className="text-base font-bold text-white">Operational Challenges</h3>
              <p className="mt-4 text-xs leading-relaxed text-white/80 md:text-sm">
                Energy businesses face high-value assets, remote and offshore operations, complex
                contractual arrangements, evolving regulatory compliance obligations, and
                significant business interruption exposures.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h3 className="text-base font-bold text-white">Key Risk Exposures</h3>
              <ul className="mt-4 space-y-2">
                {keyRiskExposures.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs text-white/85 md:text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* OUR APPROACH & MARKET ACCESS */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-page grid gap-10 md:grid-cols-2 lg:gap-16">
          <FadeIn>
            <h2 className="text-2xl text-navy md:text-3xl">Our Approach</h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              We combine technical risk assessment, structured programme design, specialist market
              access, and dedicated claims advocacy to deliver insurance solutions tailored to each
              client&apos;s operations.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-2xl text-navy md:text-3xl">Market Access</h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Through our relationships with specialist insurers, Lloyd&apos;s of London,
              international markets, and leading Nigerian underwriters, we structure insurance
              programmes that meet both regulatory and commercial requirements.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* COVERAGE CAPABILITIES */}
      <section className="relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="absolute inset-0 -z-10">
          <CldImage
            src="advocate-insurance/capabilities-bg"
            alt="Refinery capabilities background"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#081222]/85" />
        </div>
        <div className="container-page">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">COVERAGE CAPABILITIES</p>
            <h2 className="mt-3 text-2xl text-white md:text-4xl">
              Insurance Solutions Across the Energy Sector
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coverageSegments.map((seg, i) => (
              <FadeIn key={seg.title} delay={i * 0.08}>
                <div className="h-full rounded-sm border border-white/20 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-brand-red/50 hover:bg-white/10">
                  <h3 className="border-b border-white/15 pb-3 text-sm font-bold text-white md:text-base">
                    {seg.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {seg.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-white/80">
                        <span className="font-bold text-brand-red select-none">-</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ADVOCATE */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <p className="eyebrow">WHY ADVOCATE</p>
            <h2 className="mt-3 text-2xl leading-tight text-navy md:text-4xl">
              Specialist Expertise for
              <br />
              Complex Energy Risks
            </h2>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Advocate delivers more than insurance placement. We help clients structure effective
              insurance programmes, access specialist markets, and provide dedicated claims advocacy
              when losses occur.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-7">
            <div className="rounded-sm border border-border/70 bg-[#F9FAFB] p-6 sm:p-8 md:p-10 shadow-xs">
              <h3 className="text-sm font-bold text-navy md:text-base">Why clients choose us</h3>
              <div className="mt-6 space-y-3.5">
                {clientReasons.map((reason) => (
                  <div key={reason} className="flex items-center gap-3">
                    <Check className="h-4 w-4 shrink-0 text-brand-red" />
                    <span className="text-xs font-medium text-navy/90 md:text-sm">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="absolute inset-0 -z-10">
          <CldImage
            src="advocate-insurance/cta-bg"
            alt="Industrial pipeline background"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0A1628]/80" />
        </div>
        <FadeIn className="container-page mx-auto max-w-3xl text-center">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2 className="mt-3 text-2xl text-white md:text-4xl">
            Let&apos;s Discuss Your Risk Strategy.
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/80 md:text-sm">
            Whether you are developing new energy infrastructure or operating existing assets, our
            specialists are ready to discuss your insurance and risk management requirements.
            Complete the enquiry form below and we&apos;ll be in touch.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-brand-red px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-brand-red-hover"
            >
              REQUEST CONSULTATION
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}

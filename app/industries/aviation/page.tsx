import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Plane,
  PlaneTakeoff,
  Users,
  ShieldAlert,
  SatelliteDish,
  Warehouse,
  Box,
  Truck,
  Command,
  ShieldX,
  Cog,
  Globe,
  ShieldCheck,
  CircleX,
  Wrench,
  Presentation,
  type LucideIcon,
} from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PageHero } from '@/components/sections/PageHero'

export const metadata: Metadata = {
  title: 'Aviation Risk Advisory',
  description:
    'Specialist risk advisory, insurance placement, and claims advocacy for airlines, charter operators, aircraft owners, lessors, airports, MRO providers, and UAS operators.',
}

const HERO_IMAGE = '/images/industry-Avaition-Hero-Bg-Image.png'
const LANDSCAPE_IMAGE = '/images/Industry-Avaition-Right-Image-Aviation-Details.png'
const CAPABILITIES_IMAGE = '/images/Capabilities%20BG.png'
const CTA_IMAGE = '/images/industry%20Marine-CTA%20BG.png'

type Item = { icon: LucideIcon; title: string; desc: string }

const riskExposures: Item[] = [
  { icon: Plane, title: 'Aircraft Hull', desc: 'Physical damage coverage for aircraft hulls, spares, and propulsion systems during flight, taxiing, or ground operations.' },
  { icon: Users, title: 'Passenger Liability', desc: 'Comprehensive passenger legal liability coverage, addressing bodily injury, baggage loss, and transport delay provisions.' },
  { icon: ShieldAlert, title: 'Third-Party Liability', desc: 'Protection against third-party bodily injury and property damage liabilities arising from operational incidents.' },
  { icon: SatelliteDish, title: "Airport Operators' Liability", desc: 'Structured premises, airside, and operational liability protection customized for airport authorities and airfield operators.' },
  { icon: Warehouse, title: "Hangarkeepers' Liability", desc: 'Safeguards non-owned aircraft assets while stored, serviced, or maintained within your designated hangar facilities.' },
  { icon: Box, title: 'Products Liability', desc: 'Indemnity for aerospace manufacturers, component builders, and MRO service providers against post-delivery product failure claims.' },
  { icon: Truck, title: 'Ground Handling Liability', desc: 'Risk solutions covering ramp operations, baggage logistics, refueling, and catering support damage exposures.' },
  { icon: Command, title: 'UAS / Drone Liability', desc: 'Specialized liability and hull programs tailored for commercial and industrial Unmanned Aircraft Systems (UAS) operations.' },
  { icon: ShieldX, title: 'War and Allied Perils', desc: 'Specialist placement securing assets against sabotage, hijack, confiscation, political violence, and allied perils in volatile transit corridors.' },
]

const solutions: Item[] = [
  { icon: Plane, title: 'Aircraft Hull & Spares', desc: 'All-risks physical damage protection for aircraft hulls, components, and replacement spares. Covers transit hazards, testing protocols, and unscheduled maintenance relocations.' },
  { icon: ShieldAlert, title: 'Passenger & Third-Party Liability', desc: 'Integrated aviation liability protection covering third-party properties, accidental bodily injury, search-and-rescue expenses, and emergency repatriation frameworks.' },
  { icon: SatelliteDish, title: 'Airport & Hangarkeepers', desc: 'Customized third-party operational risk packages for airport authorities, air traffic providers, and aviation service operators managing complex terminal ecosystems.' },
  { icon: Cog, title: 'Aviation Products & MRO', desc: 'Liability coverage for avionics manufacturers, engine builders, and Maintenance, Repair, and Overhaul (MRO) specialists, shielding operations from design or maintenance negligence claims.' },
  { icon: Command, title: 'Unmanned Aircraft (UAS)', desc: 'Flexible and high-capacity drone hull and liability solutions designed to secure commercial inspections, aerial mapping, and modern cargo-logistics drone fleets.' },
  { icon: ShieldX, title: 'Aviation War & Allied Perils', desc: 'Specialist risk financing for physical damage or liability resulting from international war risks, strikes, hijack, sabotage, or geopolitical transport interruptions.' },
]

const framework: Item[] = [
  { icon: Globe, title: 'Global Market Access', desc: "Our longstanding relationships with direct aviation underwriters, specialized Lloyd's syndicates, and premier global insurers unlock high-capacity coverages at optimized price points." },
  { icon: Plane, title: 'Aerospace Technical Expertise', desc: 'We speak your language. Our brokers are fluent in passenger safety conventions, airframe maintenance regulations, and ICAO compliance protocols, auditing policy gaps with precision.' },
  { icon: ShieldCheck, title: 'Dedicated Aviation Claims', desc: "When incident strikes, timely recovery is paramount. Our specialized claims advocates work directly with technical assessors and legal advisors to protect your fleet's cashflow and operational continuity." },
]

const subsectors = [
  { title: 'Commercial Airlines', desc: 'Scheduled passenger carriers, regional airlines, and air cargo operators.' },
  { title: 'Charter & Business Aviation', desc: 'Charter operators, corporate flight departments, and private aircraft owners.' },
  { title: 'Aircraft Lessors & Financiers', desc: 'Lessors, lenders, and asset managers protecting interests in leased and financed aircraft.' },
  { title: 'Airports & Ground Services', desc: 'Airport authorities, fixed base operators (FBOs), ground handlers, and refuelling providers.' },
  { title: 'MRO & Aerospace Manufacturing', desc: 'Maintenance, repair, and overhaul providers, component builders, and avionics manufacturers.' },
  { title: 'Unmanned Aircraft Systems (UAS)', desc: 'Commercial drone operators for inspection, aerial mapping, surveying, and cargo delivery.' },
]

const coverage: { icon: LucideIcon; title: string; items: string[] }[] = [
  { icon: PlaneTakeoff, title: 'Commercial Airlines', items: ['Aircraft Hull & Spares', 'Passenger Liability', 'Third-Party Liability', 'Crew Personal Accident', 'War Risks'] },
  { icon: CircleX, title: 'Charter & Business', items: ['Aircraft Hull', 'Passenger & Third-Party Liability', 'Private and Corporate Aircraft', 'Ferry Flights', 'International Operations'] },
  { icon: Wrench, title: 'MRO & Ground Services', items: ["Hangarkeepers' Liability", 'Products Liability', 'Completed Operations', 'Ground Handling Liability'] },
  { icon: Presentation, title: 'Airports & Terminals', items: ["Airport Operators' Liability", 'Premises Liability', 'War & Allied Perils', 'Fixed Base Operator (FBO)'] },
  { icon: Command, title: 'Unmanned Systems (UAS)', items: ['Hull (Physical Damage)', 'Third-Party Liability', 'Commercial UAS Operations', 'Payload & Equipment', 'Operator Liability'] },
]

const reasons = [
  { title: 'Specialist Aviation Expertise', desc: 'Our team consists of industry veterans fluent in aerospace liability, safety regimes, and aviation underwriting.' },
  { title: 'Structured Risk Advisory', desc: 'Rigorous analytical auditing that maps operational exposures against global carrier appetites.' },
  { title: 'Access to Global Markets', desc: "Deep operational leverage with direct Lloyd's syndicates, key local underwriters, and global markets." },
  { title: 'Regulatory Compliance Support', desc: 'Ensuring structured compliance with both local civil aviation authorities and complex international mandates.' },
  { title: 'Dedicated Claims Advocacy', desc: 'Proactive, continuous representation from the point of incident to full cashflow recovery and settlement.' },
]

function NumberedCard({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="flex h-full items-center gap-4 rounded-md border border-border bg-white p-5 transition-all hover:border-brand-red/40 hover:shadow-sm">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red/10 text-xs font-semibold text-brand-red">
        {String(n).padStart(2, '0')}
      </span>
      <div>
        <h3 className="font-sans text-sm font-semibold text-navy">{title}</h3>
        <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}

export default function AviationPage() {
  return (
    <>
      <PageHero
        eyebrow="SPECIALIST SECTOR INSIGHT"
        title={
          <>
            Protecting Aviation Assets
            <br />
            and Aerospace Operations
          </>
        }
        description="Advocate provides specialist risk advisory, insurance placement, and claims advocacy for airlines, charter operators, aircraft owners, lessors, airports, MRO providers, Unmanned Aircraft Systems (UAS) operators, and aerospace organisations operating in highly regulated aviation environments."
        ctaLabel="Discuss Your Industry Risks"
        ctaTo="/contact"
        image={HERO_IMAGE}
        titleClassName="mt-4 text-3xl font-normal leading-[1.15] md:text-4xl lg:text-5xl"
        descriptionClassName="mt-6 max-w-2xl text-xs leading-relaxed text-white/80 md:text-sm"
      />

      {/* SECTOR OVERVIEW */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">SECTOR OVERVIEW</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Specialist Risk Solutions for the Aviation Industry
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-16">
            <FadeIn delay={0.1}>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm md:leading-7">
                Aviation operations involve high-value assets, strict regulatory oversight, and
                significant liability exposures. Whether operating commercial fleets, business
                aircraft, airports, maintenance facilities, or Unmanned Aircraft Systems (UAS),
                organisations require insurance programmes that accurately reflect their operational
                and regulatory risks.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm md:leading-7">
                Advocate works with airlines, charter operators, aircraft owners, lessors, airports,
                MRO providers, and UAS operators to structure tailored insurance solutions that
                protect aviation assets, manage liability exposures, and provide dedicated claims
                advocacy when losses occur.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* THE LANDSCAPE */}
      <section className="bg-[#EEF3FA] py-16 md:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-8">
            <p className="eyebrow">THE LANDSCAPE</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl">
              Understanding the Aviation Risk Landscape
            </h2>
            <h3 className="mt-4 font-sans text-sm font-bold text-navy md:text-base">
              Operational Challenges &amp; Regulatory Frameworks
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Aviation organisations operate in a highly regulated environment characterised by
              stringent safety standards, complex liability exposures, demanding maintenance
              requirements, evolving technologies, and significant financial and reputational risks.
              Managing these parameters requires structured placement, global underwriting
              leverage, and deep technical engineering insight.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-sans text-2xl font-bold text-brand-red">100%</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Compliance with ICAO, IATA, and local civil aviation regulatory mandates.
                </p>
              </div>
              <div>
                <p className="font-sans text-2xl font-bold text-navy">Direct Markets</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Uncapped access to specialized aerospace underwriting syndicates at Lloyd&apos;s of
                  London.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="lg:col-span-4">
            <Image
              src={LANDSCAPE_IMAGE}
              alt="Airport control tower seen from the terminal"
              width={700}
              height={840}
              className="h-80 w-full rounded-md object-cover shadow-md lg:h-[28rem]"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </FadeIn>
        </div>
      </section>

      {/* KEY RISK EXPOSURES */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">KEY RISK EXPOSURES</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Aviation Risk Landscape &amp; Liabilities
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {riskExposures.map((r, i) => (
              <FadeIn
                key={r.title}
                delay={(i % 2) * 0.08}
                className={i === riskExposures.length - 1 ? 'md:col-span-2' : ''}
              >
                <div className="h-full rounded-md border border-border bg-white p-6 transition-all hover:border-brand-red/40 hover:shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red/10 text-brand-red">
                      <r.icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-navy">{r.title}</h3>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{r.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#EEF3FA] py-16 md:py-20">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">OUR APPROACH</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Tailored Risk Strategy &amp; Advisory
            </h2>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground md:text-sm">
              We combine specialist aviation risk advisory, structured programme design, access to
              local and international aviation insurance markets, and dedicated claims advocacy to
              deliver insurance solutions tailored to each client&apos;s operations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* AVIATION INSURANCE SOLUTIONS */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-24">
        <div className="absolute inset-0 -z-10">
          <Image src={CAPABILITIES_IMAGE} alt="" fill className="object-cover opacity-15" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/90 to-[#14315c]/80" />
        </div>
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">COVERAGE HIGHLIGHTS</p>
            <h2 className="mt-3 text-2xl text-white md:text-3xl lg:text-4xl">
              Our Aviation Insurance Solutions
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-white/75 md:text-sm">
              Advocate structures comprehensive programs across highly specialized risk markets to
              deliver uninterrupted aerospace and transit operations.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-md bg-[#1B2F4F]/90 p-6 transition-all hover:bg-[#22395e] md:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-brand-red">
                      <s.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-white md:text-base">{s.title}</h3>
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-white/70">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* OUR FRAMEWORK */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">OUR FRAMEWORK</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Our Approach to Aviation Risk
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              A structured method engineered to maintain operational resilience and financial
              security across domestic and international flight environments.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {framework.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-md border border-border bg-white p-7 transition-all hover:border-brand-red/40 hover:shadow-sm">
                  <f.icon className="h-6 w-6 text-brand-red" strokeWidth={1.5} />
                  <h3 className="mt-6 font-sans text-sm font-bold text-navy md:text-base">{f.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS SERVED */}
      <section className="bg-white pb-20 md:pb-24">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">SECTORS SERVED</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Industry Expertise Across Aviation Subsectors
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Advocate provides proactive advice and custom structures designed for the operational
              demands of distinct aviation and aerospace domains.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {subsectors.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 2) * 0.08}>
                <NumberedCard n={i + 1} title={s.title} desc={s.desc} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* MARKET ACCESS */}
      <section className="bg-[#EEF3FA] py-16 md:py-20">
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">MARKET ACCESS</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">Global Market Access</h2>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground md:text-sm md:leading-7">
              Through our established business relationships with Arthur J. Gallagher and other
              international insurance and reinsurance brokers, together with leading Nigerian
              underwriters, we access specialist underwriting capacity from Lloyd&apos;s syndicates,
              international aviation insurers, and local insurance markets. This enables us to
              structure aviation insurance programmes that meet our clients&apos; commercial objectives
              and regulatory requirements.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* COVERAGE ACROSS THE SECTOR */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-24">
        <div className="absolute inset-0 -z-10">
          <Image src={CAPABILITIES_IMAGE} alt="" fill className="object-cover opacity-15" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/90 to-[#14315c]/80" />
        </div>
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">COVERAGE HIGHLIGHTS</p>
            <h2 className="mt-3 text-2xl text-white md:text-3xl lg:text-4xl">
              Insurance Solutions Across the Aviation Sector
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-white/75 md:text-sm">
              Advocate structures comprehensive programs across highly specialized risk markets to
              deliver uninterrupted aviation operations.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {coverage.map((c, i) => (
              <FadeIn key={c.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-md bg-[#1B2F4F]/90 p-6 transition-all hover:bg-[#22395e] md:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-brand-red">
                      <c.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-white md:text-base">{c.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {c.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-white/75">
                        <ChevronRight className="h-3 w-3 shrink-0 text-brand-red" strokeWidth={2.5} />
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
      <section className="bg-[#F3F8FE] py-20 md:py-24">
        <div className="container-page">
          <FadeIn>
            <p className="eyebrow">WHY ADVOCATE</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">
              Specialist Expertise for Complex Aviation Risks
            </h2>
            <p className="mt-4 max-w-4xl text-xs leading-relaxed text-muted-foreground md:text-sm">
              Advocate delivers more than insurance placement. We help clients structure effective
              aviation insurance programmes, access specialist insurance markets, and provide
              dedicated claims advocacy when losses occur.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {reasons.map((r, i) => (
              <FadeIn key={r.title} delay={(i % 2) * 0.08}>
                <NumberedCard n={i + 1} title={r.title} desc={r.desc} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-28">
        <div className="absolute inset-0 -z-10">
          <Image src={CTA_IMAGE} alt="" fill className="object-cover opacity-40" sizes="100vw" />
          <div className="absolute inset-0 bg-navy-deep/80" />
        </div>
        <FadeIn className="container-page mx-auto max-w-3xl text-center">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2 className="mt-3 text-2xl text-white md:text-4xl">
            Discuss Your Aviation Insurance Requirements
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/85 md:text-sm">
            Our specialist aviation risk advisory and brokerage team stands ready to audit your current
            coverages, explore global capacity, and craft tailored risk-transfer frameworks.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-sm bg-white px-6 py-3 text-xs font-semibold text-brand-red shadow-lg transition-colors hover:bg-white/90"
            >
              Contact Our Aviation Team
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}

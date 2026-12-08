import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Ship,
  LifeBuoy,
  Package,
  FileCheck,
  Waves,
  Warehouse,
  Leaf,
  Users,
  Anchor,
  ShieldCheck,
  Flame,
  ShieldAlert,
  Globe2,
  Compass,
  BadgeCheck,
  type LucideIcon,
} from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PageHero } from '@/components/sections/PageHero'

export const metadata: Metadata = {
  title: 'Marine Risk Advisory',
  description:
    'Specialist risk advisory, insurance placement, and claims advocacy for shipowners, operators, charterers, cargo interests, terminal operators, and offshore contractors.',
}

const HERO_IMAGE = '/images/industry%20Marine-Hero-Bg-Image.png'
const LANDSCAPE_IMAGE = '/images/industry%20Marine-Right-Image.png'
const CTA_IMAGE = '/images/industry%20Marine-CTA%20BG.png'

type Item = { icon: LucideIcon; title: string; desc: string }

const riskExposures: Item[] = [
  { icon: Ship, title: 'Hull & Machinery', desc: 'Physical damage to vessels and onboard equipment from sea perils, collisions, and drydock incidents.' },
  { icon: LifeBuoy, title: 'Protection & Indemnity (P&I)', desc: 'Third-party liability for crew injuries, cargo loss, environmental spills, and wreck removals.' },
  { icon: Package, title: 'Cargo Loss and Damage', desc: 'All-risk protection for goods in transit across sea, road, rail, and air.' },
  { icon: FileCheck, title: "Charterers' Liability", desc: 'Liability exposures arising from charterparty obligations and vessel operations.' },
  { icon: Waves, title: 'Offshore Construction and Installation Risks', desc: 'Complex risks associated with offshore installation, commissioning, and support vessel operations.' },
  { icon: Warehouse, title: 'Port and Terminal Liabilities', desc: 'Operational risks for terminal operators, stevedores, and port infrastructure.' },
  { icon: Leaf, title: 'Environmental Liability', desc: 'Pollution and environmental damage risks, including oil spills and wreck removal obligations.' },
  { icon: Users, title: 'Crew-Related Liabilities', desc: 'Medical evacuations, injury claims, and crew-related operational risks.' },
]

const solutions: Item[] = [
  { icon: Anchor, title: 'Hull & Machinery (H&M)', desc: "Physical damage protection for your vessel's hull, machinery, and onboard equipment against sea perils, collisions, and drydock incidents. Includes specialized salvage and general average coverage." },
  { icon: LifeBuoy, title: 'Protection & Indemnity (P&I)', desc: 'Mutual third-party liability protection covering critical crew injuries, medical evacuations, accidental cargo loss, environmental oil spills, wreck removals, and physical dock collisions.' },
  { icon: Package, title: 'Cargo Insurance', desc: 'Comprehensive all-risk solutions covering international transport of goods and commodities via sea, road, rail, or air. Includes options for delay-in-start-up and warehouse-to-warehouse extensions.' },
  { icon: ShieldCheck, title: 'Marine Liabilities', desc: 'Operational risk transfer designed explicitly for terminal operators, port authorities, stevedores, marine repair yards, and shipwrights facing specialized negligence claims.' },
  { icon: Flame, title: 'Offshore Energy', desc: 'Coverage for fixed and floating production platforms, subsea pipelines, drilling operations, specialized support vessels, and complex wind-farm/renewables construction risks.' },
  { icon: ShieldAlert, title: 'War, Kidnap & Ransom', desc: 'Specialist placement for hull war perils, strikes, sabotage, political violence, piracy ransoms, and complex marine sanctions compliance. Safeguards cashflow in high-risk zones.' },
]

const framework: Item[] = [
  { icon: Globe2, title: 'Global Market Access', desc: "Our longstanding relationships with direct marine underwriters, specialized mutual P&I Clubs, and Lloyd's syndicates grant our clients exclusive, direct market leverage. We structure placement to unlock global capacity at optimal pricing points." },
  { icon: Compass, title: 'Technical Marine Expertise', desc: 'We speak your language. Our brokers are fluent in charterparty contracts, general average regulations, marine classification rules, and complex offshore construction protocols. This structural understanding allows us to audit hidden gaps in policy quality.' },
  { icon: BadgeCheck, title: 'Dedicated Marine Claims', desc: 'When incident strikes, timely recovery is paramount. Our specialized claims advocates work directly with salvors, classification societies, and average adjusters to defend your recovery, protecting your cashflow from start to final settlement.' },
]

const subsectors = [
  { title: 'Commercial Shipping', desc: 'Fleets, bulk carriers, tankers, container vessels, and cargo liner operators.' },
  { title: 'Offshore Oil & Gas', desc: 'Exploration assets, offshore supply vessels (OSVs), tugs, and drillships.' },
  { title: 'Ports & Terminals', desc: 'Port infrastructure, drydock facilities, and stevedoring risk environments.' },
  { title: 'Fishing & Aquaculture', desc: 'Commercial trawlers, processing vessels, and specialized aquaculture enclosures.' },
  { title: 'Superyachts & Leisure Marine', desc: 'Superyachts, prestige charter vessels, and luxury marina facilities.' },
  { title: 'Marine Contractors', desc: 'Dredging fleets, cable-laying, subsea pipe-laying, and salvage engineers.' },
]

export default function MarinePage() {
  return (
    <>
      <PageHero
        eyebrow="SPECIALIST MARINE PRACTICE"
        title={
          <>
            Protecting Marine Assets
            <br />
            and Maritime Operations
          </>
        }
        description="Advocate provides specialist risk advisory, insurance placement, and claims advocacy for shipowners, operators, charterers, cargo interests, terminal operators, and offshore contractors across the maritime sector."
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
              Specialist Risk Solutions for the Maritime Industry
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-16">
            <FadeIn delay={0.1}>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm md:leading-7">
                Maritime operations exist in an environment defined by severe physical exposures,
                stringent international conventions, and immense financial liability. Whether
                transporting raw materials across oceans or managing domestic commercial fleets, your
                risk profile is deeply tied to volatile global supply chains. At Advocate, we
                translate these operational complexities into robust insurance programs that secure
                performance.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm md:leading-7">
                Our experienced marine brokers work closely with shipowners, commercial operators,
                charterers, and port authorities worldwide. We combine deep technical knowledge of
                marine architecture, P&amp;I Club arrangements, and cargo logistics with immediate
                access to direct specialist underwriters and Lloyd&apos;s syndicates, crafting
                bespoke risk financing strategies.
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
              Understanding the Marine Risk Landscape
            </h2>
            <h3 className="mt-4 font-sans text-sm font-bold text-navy md:text-base">
              Operational Challenges &amp; Legal Frameworks
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Maritime businesses operate in a uniquely demanding landscape shaped by heavy
              international regulations, evolving P&amp;I liability requirements, port congestion,
              environmental pollution mandates, and geopolitical tensions. Piracy, sudden weather
              fluctuations, and unexpected vessel arrests represent ever-present threats to asset
              protection and operational continuity. Managing these complex parameters requires a
              strategic partner with localized knowledge and a global perspective.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-sans text-2xl font-bold text-brand-red">90%</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Of global trade is carried by sea, creating severe concentration risks.
                </p>
              </div>
              <div>
                <p className="font-sans text-2xl font-bold text-navy">$3B+</p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Total limits placed annually into specialized marine syndicates.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="lg:col-span-4">
            <Image
              src={LANDSCAPE_IMAGE}
              alt="Container port with cranes at sunset"
              width={700}
              height={940}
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
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">Key Risk Exposures</h2>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {riskExposures.map((r, i) => (
              <FadeIn key={r.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-md border border-border bg-white p-6 transition-all hover:border-brand-red/40 hover:shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-brand-red/10 text-brand-red">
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
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">Our Approach</h2>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground md:text-sm">
              We combine specialist marine risk advisory, structured programme design, access to
              international marine insurance markets, and dedicated claims advocacy to deliver
              insurance solutions tailored to each client&apos;s operations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* MARKET ACCESS */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-page">
          <FadeIn className="max-w-4xl">
            <p className="eyebrow">MARKET ACCESS</p>
            <h2 className="mt-3 text-2xl text-navy md:text-3xl lg:text-4xl">Market Access</h2>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Through our established business relationships with Arthur J. Gallagher and other
              international insurance and reinsurance brokers, we access specialist underwriting
              capacity from Lloyd&apos;s of London syndicates, International Group (IG) P&amp;I Clubs
              where appropriate, international marine insurers, and leading Nigerian underwriters.
              This enables us to structure marine insurance programmes that address complex marine
              risks while meeting both commercial objectives and regulatory requirements.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* MARINE INSURANCE SOLUTIONS */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-24">
        <div className="absolute inset-0 -z-10">
          <Image src={HERO_IMAGE} alt="" fill className="object-cover opacity-10" sizes="100vw" />
          <div className="absolute inset-0 bg-navy-deep/80" />
        </div>
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">COVERAGE HIGHLIGHTS</p>
            <h2 className="mt-3 text-2xl text-white md:text-3xl lg:text-4xl">
              Our Marine Insurance Solutions
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-white/75 md:text-sm">
              Advocate structures comprehensive programs across highly specialized risk markets to
              deliver uninterrupted maritime operations.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-md border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition-all hover:border-brand-red/50 hover:bg-white/10 md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-red">
                      <s.icon className="h-4 w-4" strokeWidth={1.5} />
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
              Our Approach to Marine Risk
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              A structured method engineered to maintain operational resilience and financial
              security across domestic and deep-sea environments.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {framework.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-md border border-border bg-white p-7 transition-all hover:border-brand-red/40 hover:shadow-sm">
                  <f.icon className="h-6 w-6 text-brand-red" strokeWidth={1.25} />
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
              Industry Expertise Across Maritime Subsectors
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Advocate provides proactive advice and custom structures designed for the operational
              demands of distinct maritime domains.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {subsectors.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 2) * 0.08}>
                <div className="flex h-full items-center gap-4 rounded-md border border-border bg-white p-5 transition-all hover:border-brand-red/40 hover:shadow-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red/10 text-xs font-semibold text-brand-red">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-navy">{s.title}</h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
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
            Discuss Your Marine Insurance Requirements
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/85 md:text-sm">
            Our specialist marine risk advisory and brokerage team stands ready to audit your current
            coverages, explore global capacity, and craft tailored risk-transfer frameworks.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-sm bg-white px-6 py-3 text-xs font-semibold text-brand-red shadow-lg transition-colors hover:bg-white/90"
            >
              Contact Our Marine Team
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}

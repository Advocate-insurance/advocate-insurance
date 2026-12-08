import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Users,
  Handshake,
  Scale,
  Award,
  Calendar,
} from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { CTASection } from '@/components/sections/CTASection'
import { HomeHero } from '@/components/sections/HomeHero'
import { WorldMap } from '@/components/sections/WorldMap'
import type { IconCard, SectorCard } from '@/types'

const whyChooseAib: { icon: string; title: string; desc: string }[] = [
  { icon: '/icons/expertise.svg', title: 'Expertise', desc: 'Sector-focused advisory.' },
  { icon: '/icons/governance.svg', title: 'Governance', desc: 'Regulatory-first approach.' },
  { icon: '/icons/advocacy.svg', title: 'Advocacy', desc: 'Protecting your interests.' },
  { icon: '/icons/global.svg', title: 'Global', desc: 'International market access.' },
  { icon: '/icons/assurance.svg', title: 'Assurance', desc: 'NAICOM Professional Indemnity cover.' },
]

const sectors: SectorCard[] = [
  {
    title: 'Energy',
    desc: 'Upstream, Midstream & Downstream Operations',
    img: '/images/industry-energy.jpg',
  },
  {
    title: 'Marine',
    desc: 'Maritime Logistics, Cargo & Offshore Exposure',
    img: '/images/industry-marine.jpg',
  },
  {
    title: 'Aviation',
    desc: 'Aviation Assets, Operations & Liability Programmes',
    img: '/images/industry-aviation.jpg',
  },
  {
    title: 'Engineering & Infrastructure',
    desc: 'Projects, Industrial Assets & Critical Infrastructure',
    img: '/images/industry-infrastructure.jpg',
  },
]

const costOptimization: { icon: string; title: string; desc: string }[] = [
  { icon: '/icons/risk assessment.svg', title: 'Risk Assessment', desc: 'Comprehensive risk profiling and exposure identification.' },
  { icon: '/icons/market intelligence.svg', title: 'Market Intelligence', desc: 'Dynamic market analysis to identify optimal opportunities.' },
  { icon: '/icons/strategic negotiation.svg', title: 'Strategic Negotiation', desc: 'Leverage relationships to secure the most competitive terms.' },
  { icon: '/icons/placement optimization.svg', title: 'Placement Optimization', desc: 'Structured placement that balances cost, coverage and certainty.' },
]

const claimsFramework: string[] = [
  'Claims notification and incident co-ordination',
  'Policy coverage analysis and claims strategy',
  'Documentation review and claims presentation',
  'Coordination with insurers, loss adjusters and surveyors',
  'Technical review of claim assessments',
  'Commercial negotiation and settlement advocacy',
  'Settlement monitoring and recovery support',
]

const claimsRole =
  'Following the loss, AIB assumed responsibility for coordinating the claims process on behalf of the client. This included reviewing policy coverage, developing the claims strategy, coordinating documentation, engaging insurers and loss adjusters, reviewing technical findings, and facilitating resolution throughout the claims process.'

const recoveryOutcomes: { icon: string; title: string; desc: string }[] = [
  {
    icon: '/icons/recovery accelerated.svg',
    title: 'Recovery Accelerated',
    desc: 'Driving faster claim resolution and improved cash flow.',
  },
  {
    icon: '/icons/operational continuity.svg',
    title: 'Operational Continuity Preserved',
    desc: 'Minimizing disruption and helping businesses stay on track.',
  },
  {
    icon: '/icons/structured claims.svg',
    title: 'Structured Claims Management',
    desc: 'A disciplined approach to evidence, negotiation and settlement.',
  },
  {
    icon: '/icons/stakeholder interest.svg',
    title: 'Stakeholder Interests Protected',
    desc: 'Safeguarding financial, operational and reputational interests.',
  },
]

const claimsPhilosophy = [
  'Insurance claims are financial recovery events requiring technical expertise, disciplined process management and effective stakeholder engagement.',
  "AIB applies a structured claims advocacy methodology designed to maximise policy recovery, accelerate settlement and protect our clients' commercial interests.",
]

const advisors: IconCard[] = [
  { icon: Scale, title: 'Technical Expertise', desc: 'Deep sector knowledge across complex and regulated markets.' },
  { icon: Users, title: 'Client Advocacy', desc: 'Representing client interests throughout the risk lifecycle.' },
  { icon: Award, title: 'Governance & Integrity', desc: 'Operating with the highest standards of professionalism.' },
  { icon: Handshake, title: 'Trusted Partnership', desc: 'Building long-term relationships through consistent delivery.' },
]

const globalCaps: { icon: string; title: string; desc: string }[] = [
  { icon: '/icons/global reach.svg', title: 'Global Reach', desc: 'Access to leading local and international insurance markets for complex and specialist risks.' },
  { icon: '/icons/technical expertise.svg', title: 'Technical Expertise', desc: 'Tailored insurance programmes for complex commercial and industrial exposures.' },
  { icon: '/icons/market intelligence.svg', title: 'Market Intelligence', desc: 'Market insights that support informed risk and insurance decisions.' },
  { icon: '/icons/claims advocacy.svg', title: 'Claims Advocacy', desc: 'Strategic claims support focused on timely and equitable recoveries.' },
  { icon: '/icons/long-term partnership.svg', title: 'Long-Term Partnership', desc: 'Trusted advice and responsive support throughout the insurance lifecycle.' },
]

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* WHY CHOOSE AIB */}
      <section className="border-t border-white/10 bg-navy-deep text-white">
        <div className="container-page py-14 md:py-16">
          <FadeIn className="mb-10 text-center">
            <p className="eyebrow">Trust &amp; Governance</p>
            <h2 className="mt-3 text-xl md:text-3xl">Why Leading Organisations Choose AIB</h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-center sm:grid-cols-3 md:grid-cols-5">
            {whyChooseAib.map((w, i) => (
              <FadeIn key={w.title} delay={i * 0.06}>
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/20">
                  <Image src={w.icon} alt="" width={16} height={16} className="h-4 w-4" />
                </div>
                <div className="mt-4 font-serif text-base md:text-lg">{w.title}</div>
                <div className="mt-1 text-[11px] text-white/60">{w.desc}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTOR EXPERTISE */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Industry Specialization</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Deep Sector Expertise
              <br />
              Across Complex Industries
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              For clients in sectors where operational and regulatory exposures demand experience and
              discipline, our sector-led approach delivers programme structuring aligned with the
              realities of operations.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {sectors.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.08}>
                <Link
                  href="/industries"
                  className="group block overflow-hidden rounded-sm bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.title}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-navy">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CLAIMS ADVOCACY */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-3xl">
            <p className="eyebrow">Claims Advocacy</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Claims Advocacy Experience
              <br />
              Protecting Recovery. Preserving Business Continuity.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              At Advocate Insurance Brokers Ltd (AIB), we believe the true value of an insurance
              programme is realised when a loss occurs. Our Claims Advocacy team provides strategic
              oversight throughout the claims lifecycle, representing our clients&apos; interests from
              first notification through final settlement.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Working closely with insurers, loss adjusters, surveyors and other stakeholders, we
              coordinate the claims process to achieve timely, equitable and policy-compliant
              recoveries while minimising operational disruption.
            </p>
          </FadeIn>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-5">
            <FadeIn className="lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-widest text-navy">
                Our Claims Advocacy Framework
              </p>
              <div className="relative mt-6 pl-6">
                <div className="absolute bottom-1 left-[3px] top-1 w-px bg-brand-red/25" />
                <ul className="space-y-6">
                  {claimsFramework.map((item) => (
                    <li key={item} className="relative">
                      <span className="absolute -left-6 top-1 h-2.5 w-2.5 rounded-full bg-brand-red" />
                      <span className="text-sm font-bold text-navy">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="rounded-sm bg-white p-8 shadow-xl lg:col-span-3">
              <div className="space-y-8">
                <div className="grid items-start gap-x-8 sm:grid-cols-[1fr_260px]">
                  <div>
                    <p className="text-sm font-bold text-brand-red md:text-base">Claims Experience</p>
                    <p className="mt-4 text-5xl font-extrabold text-navy md:text-6xl">₦5.2B</p>
                    <p className="mt-3 text-lg font-bold text-blue-800 md:text-xl">Risk Exposure</p>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy/20 text-navy">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-800">
                        Settlement Timeline
                      </p>
                      <p className="mt-1 text-[11px] text-navy">Within 8 Weeks</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">From incident to settlement</p>
                    </div>
                  </div>
                </div>

                <div className="grid items-start gap-x-8 sm:grid-cols-[1fr_260px]">
                  <div>
                    <p className="text-sm font-bold text-navy">Our Role</p>
                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{claimsRole}</p>
                  </div>
                  <div className="flex gap-3">
                    <Image src="/icons/sector.svg" alt="" width={48} height={48} className="h-12 w-12 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-800">Sector</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">Marine Cargo Insurance Claim</p>
                    </div>
                  </div>
                </div>

                <div className="grid items-start gap-x-8 sm:grid-cols-[1fr_260px]">
                  <div>
                    <p className="text-sm font-bold text-navy">Our Claims Philosophy</p>
                    {claimsPhilosophy.map((p) => (
                      <p key={p} className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Image src="/icons/outcome.svg" alt="" width={48} height={48} className="h-12 w-12 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-800">Outcome</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        AIB secured a recovery of over{' '}
                        <strong className="font-bold text-navy">₦250 million</strong> within eight
                        weeks, enabling the client to restore operations promptly and minimise the
                        financial impact of the loss.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="mt-16">
            <p className="text-sm font-bold uppercase tracking-wide text-navy">
              Delivering Measurable Recovery Outcomes
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {recoveryOutcomes.map((o) => (
                <div key={o.title} className="flex gap-3">
                  <Image src={o.icon} alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy">{o.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{o.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* COST OPTIMIZATION */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Cost Optimization</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Optimising Insurance Costs
              <br />
              Without Compromising Protection
            </h2>
            <p className="mt-5 text-sm text-white/70">
              We engage strategically with local and international insurance markets to secure
              optimal coverage, specialist underwriting capacity, and competitive commercial terms
              tailored to each client&apos;s risk profile.
            </p>
          </FadeIn>

          <div className="relative mt-14">
            <div className="pointer-events-none absolute inset-x-0 top-[52px] hidden border-t-2 border-dashed border-white/20 lg:block" />
            <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {costOptimization.map((s, i) => (
                <FadeIn key={s.title} delay={i * 0.08}>
                  <div className="h-full rounded-sm bg-navy-soft p-6 text-center">
                    <Image src={s.icon} alt="" width={24} height={24} className="mx-auto h-6 w-6" />
                    <div className="mx-auto mt-4 grid h-9 w-9 place-items-center rounded-full bg-white text-xs font-bold text-navy">
                      0{i + 1}
                    </div>
                    <h3 className="mt-4 text-xs font-bold uppercase tracking-wider">{s.title}</h3>
                    <p className="mt-2 text-xs text-white/70">{s.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={0.4} className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-sm bg-brand-red px-5 py-3 text-xs font-semibold transition-colors hover:bg-brand-red-hover"
            >
              Discuss Your Strategy{' '}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* GLOBAL CAPACITY */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Global Capacity &amp; Market Access</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Accessing Local Expertise.
              <br />
              Leveraging Global Capacity.
            </h2>
            <p className="mt-5 text-sm text-white/70">
              Combining deep local market knowledge with access to international insurance markets
              to structure tailored solutions for complex commercial, industrial, and specialist
              risks.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="mt-12">
            <WorldMap />
          </FadeIn>

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
            {globalCaps.map((g, i) => (
              <FadeIn key={g.title} delay={i * 0.06} className="lg:pl-8 lg:first:pl-0">
                <Image src={g.icon} alt="" width={44} height={44} className="h-11 w-11" />
                <h3 className="mt-4 text-sm font-semibold">{g.title}</h3>
                <p className="mt-2 text-xs text-white/65">{g.desc}</p>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3} className="mt-10">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-sm bg-brand-red px-5 py-3 text-xs font-semibold transition-colors hover:bg-brand-red-hover"
            >
              Explore our Solutions{' '}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* LEADERSHIP & EXPERIENCE */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Leadership &amp; Experience</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Experienced Advisors.
              <br />
              Trusted Representation.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              Governance, professional accountability, and stakeholder context drive how we represent
              clients and engage with insurance markets locally and internationally.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((a, i) => (
              <FadeIn key={a.title} delay={i * 0.06}>
                <div className="h-full rounded-sm bg-cream p-6 transition-shadow hover:shadow-md">
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-navy/20 text-navy">
                    <a.icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold text-navy">{a.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{a.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Consultation & Engagement"
        title="Let's Structure Your Risk Exposure Properly."
        description="Whether you're reviewing your insurance programme, assessing emerging risks, planning business growth, or seeking advice on insurance or claims, our specialists are ready to help you make informed decisions and protect your business."
        ctaLabel="Request a Consultation"
        image="advocate-insurance/cta"
      />
    </>
  )
}

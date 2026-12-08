import type { Metadata } from 'next'
import Image from 'next/image'
import { CldImage } from 'next-cloudinary'
import {
  Search,
  ClipboardCheck,
  Building2,
  PenTool,
  Settings2,
  LifeBuoy,
  Zap,
  Anchor,
  Plane,
  HardHat,
  Factory,
  Banknote,
  Landmark,
} from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PageHero } from '@/components/sections/PageHero'
import { CTASection } from '@/components/sections/CTASection'
import type { IconCard, NumberedStep } from '@/types'

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Strategic risk solutions for businesses that cannot afford failure: advisory, insurance programme design, claims advocacy, and global market access.',
}

const advisoryPoints: { icon: string; title: string; desc: string }[] = [
  { icon: '/icons/exposure-assessment.svg', title: 'Exposure Assessment', desc: 'Identifying operational, financial, contractual and commercial risks across your organisation.' },
  { icon: '/icons/programme-design.svg', title: 'Programme Design', desc: 'Developing insurance and risk financing strategies aligned with your operational priorities.' },
  { icon: '/icons/risk-analysis.svg', title: 'Risk Analysis', desc: 'Assessing the likelihood and financial impact of identified exposures.' },
  { icon: '/icons/strategic-guidance.svg', title: 'Strategic Guidance', desc: 'Providing independent advice that strengthens resilience and supports informed decision-making.' },
]

const programmeSteps: (NumberedStep & { icon: string })[] = [
  { num: '01', icon: '/icons/understanding-your-business.svg', title: 'Understanding Your Business', desc: 'Assessing operations, exposures, contractual obligations, and insurance requirements.' },
  { num: '02', icon: '/icons/market-intelligence.svg', title: 'Market Intelligence', desc: 'Evaluating underwriting appetite, available capacity, pricing trends, and specialist market opportunities.' },
  { num: '03', icon: '/icons/strategic-negotiation.svg', title: 'Strategic Negotiation', desc: 'Negotiating policy terms, deductibles, coverage enhancements, and competitive premiums.' },
  { num: '04', icon: '/icons/placement-optimization.svg', title: 'Placement Optimization', desc: 'Implementing insurance solutions and coordinating policy documentation and administration.' },
]

const claimsSteps: NumberedStep[] = [
  { num: '01', title: 'Immediate Response', desc: 'Prompt engagement following an incident to establish facts and coordinate next steps.' },
  { num: '02', title: 'Technical Assessment', desc: 'Reviewing policy response, financial implications, and recovery strategy.' },
  { num: '03', title: 'Claims Preparation', desc: 'Preparing documentation, supporting evidence, and claims submissions.' },
  { num: '04', title: 'Negotiation', desc: 'Representing your interests with insurers, adjusters, and other stakeholders.' },
  { num: '05', title: 'Settlement and Recovery', desc: 'Supporting fair settlements and timely financial recovery.' },
]

const marketAccessSectors: { icon: IconCard['icon']; label: string }[] = [
  { icon: Zap, label: 'Energy and Natural Resources' },
  { icon: Anchor, label: 'Marine and Logistics' },
  { icon: Plane, label: 'Aviation' },
  { icon: Building2, label: 'Engineering and Infrastructure' },
  { icon: HardHat, label: 'Construction' },
  { icon: Factory, label: 'Manufacturing' },
  { icon: Banknote, label: 'Financial Institutions' },
  { icon: Landmark, label: 'Government and Public Sector' },
]

const riskFramework: (NumberedStep & { icon: IconCard['icon'] })[] = [
  { num: '', icon: Search, title: 'Discover', desc: 'Understanding your business, objectives, operations, and exposures.' },
  { num: '', icon: ClipboardCheck, title: 'Assess', desc: 'Analysing operations, financial, contractual, and strategic risks.' },
  { num: '', icon: PenTool, title: 'Design', desc: 'Developing tailored risk and insurance management solutions.' },
  { num: '', icon: Settings2, title: 'Execute', desc: 'Negotiating with insurers and implementing the agreed programme.' },
  { num: '', icon: LifeBuoy, title: 'Recover', desc: 'Providing ongoing claims advocacy and post-loss support.' },
]

const whyChooseUsLeft: string[] = [
  'Independent, client-focused advice',
  'Strong relationships with leading insurers',
  'Dedicated claims advocacy',
]

const whyChooseUsRight: string[] = [
  'Tailored insurance programme design',
  'Access to local and international insurance markets',
  'Responsive, long-term partnership',
]

const industriesServed: string[] = [
  'Energy',
  'Marine',
  'Aviation',
  'Construction',
  'Transportation & Logistics',
  'Government & Public Sector',
  'Engineering & Infrastructure',
  'Manufacturing',
  'Financial Services',
  'Trading & Commercial Enterprises',
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Strategic Risk Solutions
            <br />
            for Businesses That
            <br />
            Cannot Afford Failure.
          </>
        }
        description="Risk is an inevitable part of doing business. Managing it effectively is what protects performance, preserves continuity, and supports sustainable growth. Advocate Insurance Brokers delivers strategic risk advisory, insurance placement, claims advocacy, and access to specialist insurance markets. We help organisations identify, manage, and transfer complex risks through practical, tailored solutions aligned with their operational objectives and risk appetite."
        ctaLabel="Discuss Your Risk Exposure"
        image="advocate-insurance/about-hero"
        contentClassName="-mt-8 md:-mt-12"
        titleClassName="mt-4 text-xl font-normal leading-[1.15] md:text-3xl lg:text-4xl"
        descriptionClassName="mt-5 text-xs leading-relaxed text-white/80 md:text-sm"
      />

      {/* RISK ADVISORY */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="eyebrow">Risk Advisory</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Understanding Risk
              <br />
              Before It Becomes Loss.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              Effective protection begins with understanding your exposures. We assess your
              operations, assets, contractual obligations, and business activities to identify
              potential risks and develop practical insurance and risk management strategies
              aligned with your business objectives.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {advisoryPoints.map((p) => (
                <div key={p.title}>
                  <h4 className="text-sm font-bold uppercase tracking-wide text-navy">
                    {p.title}
                  </h4>
                  <div className="mt-2 flex gap-3">
                    <Image src={p.icon} alt="" width={28} height={28} className="h-7 w-7 shrink-0" />
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-sm shadow-xl">
              <Image
                src="/images/boardroom.jpg"
                alt="Risk advisory meeting"
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* INSURANCE PROGRAMME DESIGN & PLACEMENT */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Insurance Programme Design &amp; Placement</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Optimising Protection.
              <br />
              Maximising Value.
            </h2>
            <p className="mt-5 text-sm text-white/70">
              The right insurance programme delivers more than competitive pricing, it provides
              certainty when it matters most. We structure insurance programmes that balance
              protection, cost efficiency, policy quality, and insurer financial strength, placing
              risks with reputable local and international insurance markets.
            </p>
          </FadeIn>

          <div className="relative mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[100px] hidden lg:block"
            >
              {[25, 50, 75].map((leftPct) => (
                <svg
                  key={leftPct}
                  viewBox="0 0 64 24"
                  className="absolute h-6 w-16 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${leftPct}%` }}
                >
                  <path
                    d="M2 14 Q32 -2 62 14"
                    stroke="white"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              ))}
            </div>
            <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {programmeSteps.map((s, i) => (
                <FadeIn key={s.num} delay={i * 0.08}>
                  <div className="h-full rounded-sm bg-navy-soft p-6 text-center">
                    <div className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-white text-[11px] font-bold text-navy">
                      {s.num}
                    </div>
                    <Image
                      src={s.icon}
                      alt=""
                      width={64}
                      height={64}
                      className="mx-auto mt-3 h-16 w-16"
                    />
                    <h3
                      className={`mt-4 text-sm font-bold tracking-wide ${i === 0 ? '' : 'uppercase'}`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-2 text-xs text-white/70">{s.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLAIMS ADVOCACY & RECOVERY */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Claims Advocacy &amp; Recovery</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Protecting Recovery.
              <br />
              Preserving Business Continuity.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              A claim is a true measure of any insurance programme. When losses occur, Advocate
              represents your interests throughout the claims process, coordinating documentation,
              engaging insurers and loss adjusters, negotiating settlements, and supporting timely
              financial recovery. Our objective is to minimise disruption, protect cash flow, and
              help your business recover as efficiently as possible.
            </p>
          </FadeIn>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <FadeIn>
              <div className="overflow-hidden rounded-sm shadow-xl">
                <CldImage
                  src="advocate-insurance/claims-advocacy-about"
                  alt="Engineers reviewing plans"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1} className="rounded-sm bg-white p-8 shadow-xl">
              <p className="eyebrow">Our Claims Process</p>
              <ol className="mt-6 space-y-5">
                {claimsSteps.map((s) => (
                  <li key={s.num} className="flex gap-4 border-b border-border/60 pb-4 last:border-0">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red text-xs font-bold text-white">
                      {s.num}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy">
                        {s.title}
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* GLOBAL MARKET ACCESS */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Global Market Access</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Access to Specialist
              <br />
              Insurance Capacity.
            </h2>
            <p className="mt-5 text-sm text-white/70">
              Some risks require expertise and underwriting capacity beyond the local market.
              Through established relationships with leading local insurers and international
              insurance markets, we provide clients with access to specialist insurance solutions
              for complex, high-value, and multinational risks.
            </p>
          </FadeIn>

          <p className="mt-12 text-xs font-bold uppercase tracking-widest text-white/60">
            Our market access supports organisations operating across:
          </p>
          <div className="mt-8 grid gap-x-6 gap-y-10 text-center sm:grid-cols-4">
            {marketAccessSectors.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.05}>
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-white/25">
                  <s.icon className="h-4 w-4" />
                </div>
                <p className="mt-3 text-xs font-medium text-white/80">{s.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* RISK MANAGEMENT FRAMEWORK */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Our Risk Management Framework</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              A Structured Approach
              <br />
              to Managing Risk
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              Every engagement follows a disciplined process designed to deliver effective and
              sustainable risk solutions.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {riskFramework.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.07}>
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-navy/15 text-navy">
                    <f.icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-navy">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ORGANISATIONS CHOOSE ADVOCATE */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="max-w-2xl">
            <p className="eyebrow">Why Organisations Choose Advocate</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Independent Advice. Technical
              <br />
              Expertise. Trusted Partnership.
            </h2>
            <p className="mt-5 text-sm text-white/70">
              We believe an insurance broker should do more than arrange policies. Our role is to
              provide objective advice, represent your interests, and help you make informed
              decisions that protect your business today while supporting future growth.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-12">
            <p className="text-sm font-bold text-white">Why clients work with us</p>
            <div className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2">
              {[...whyChooseUsLeft, ...whyChooseUsRight].map((item) => (
                <div key={item} className="flex items-start gap-3 border-b border-white/10 py-3">
                  <span className="mt-2 h-0.5 w-4 shrink-0 bg-brand-red" />
                  <span className="text-sm text-white/85">{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="eyebrow">Industries We Serve</p>
            <h2 className="mt-3 text-2xl md:text-4xl">
              Industry Expertise That
              <br />
              Understands Your Risks
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              We provide specialist insurance and risk advisory solutions across a broad range of
              industries, including:
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5">
              {industriesServed.map((label, i) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-red text-[11px] font-bold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-navy">{label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-sm shadow-xl">
              <CldImage
                src="advocate-insurance/industries-about"
                alt="Industrial site"
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection
        eyebrow="Consultation & Engagement"
        title="Let's Discuss Your Business Risks"
        description="Every organisation faces uncertainty. The difference lies in how effectively those risks are understood, managed, and transferred. Whether you are reviewing your insurance programme, financing major projects, or strengthening your overall risk strategy, our specialists are ready to help."
        ctaLabel="Request a Consultation"
        secondaryCtaLabel="Speak With Our Team"
        image="advocate-insurance/cta"
      />
    </>
  )
}

import type { Metadata } from 'next'
import { CldImage } from 'next-cloudinary'
import Link from 'next/link'
import type { ComponentType } from 'react'
import {
  ShieldCheck,
  Boxes,
  Users,
  Globe,
  Target,
  Landmark,
  ArrowRight,
} from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'
import { PageHero } from '@/components/sections/PageHero'
import { CTASection } from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Risk advisory, insurance placement, and claims advocacy for energy, marine, aviation, and engineering infrastructure clients.',
}

function MarketCapabilityIcon({ className = 'h-6 w-6 text-navy' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="6" r="2.2" />
      <circle cx="7" cy="8.5" r="1.8" />
      <circle cx="17" cy="8.5" r="1.8" />
      <circle cx="12" cy="18" r="3" />
      <path d="M12 14v1" />
      <path d="M12 21v1" />
      <path d="M8.5 18h1" />
      <path d="M14.5 18h1" />
      <path d="M9.5 15.5l.8.8" />
      <path d="M13.7 19.7l.8.8" />
      <path d="M14.5 15.5l-.8.8" />
      <path d="M10.3 19.7l-.8.8" />
    </svg>
  )
}

interface IndustryBlock {
  icon: ComponentType<{ className?: string }>
  title: string
  desc: string
}

interface IndustrySection {
  eyebrow: string
  title: string
  image: string
  buttonLabel: string
  buttonTo: string
  blocks: IndustryBlock[]
}

const industries: IndustrySection[] = [
  {
    eyebrow: 'ENERGY',
    title: 'Managing Risk Across\nComplex Energy Operations.',
    image: 'advocate-insurance/energy',
    buttonLabel: 'Explore Marine Risk Solutions',
    buttonTo: '/industries/energy',
    blocks: [
      {
        icon: ShieldCheck,
        title: 'Sector Challenges',
        desc: 'Energy operations face significant exposure from assets concentration, operational liabilities, supply chain dependence, and evolving regulatory requirements.',
      },
      {
        icon: Boxes,
        title: 'Risk Environment',
        desc: 'Global supply chains, offshore activities, cargo movement, and maritime infrastructure create dynamic and interconnected risk profiles.',
      },
      {
        icon: Users,
        title: 'AIB Approach',
        desc: 'Our team works with clients to structure marine insurance programmes, evaluate exposures, and support recovery through claims advocacy when incidents occur.',
      },
      {
        icon: MarketCapabilityIcon,
        title: 'Market Capability',
        desc: 'Access to specialist marine markets supporting cargo, hull, logistics, and offshore operations.',
      },
    ],
  },
  {
    eyebrow: 'MARINE',
    title: 'Supporting Critical Aviation\nOperations.',
    image: 'advocate-insurance/marine',
    buttonLabel: 'Explore Marine Risk Solutions',
    buttonTo: '/industries/marine',
    blocks: [
      {
        icon: ShieldCheck,
        title: 'Sector Challenges',
        desc: 'Marine businesses operate within a constantly changing environment influenced by global trade movements, cargo values, vessel operations, regulatory requirements, and port infrastructure dependencies.',
      },
      {
        icon: Boxes,
        title: 'Risk Environment',
        desc: 'Cargo transportation, offshore support operations, shipping logistics, terminal activities, and marine infrastructure create layered exposures that often extend across multiple jurisdictions and stakeholders.',
      },
      {
        icon: Users,
        title: 'AIB Approach',
        desc: 'Our marine specialists help clients understand operational exposures, evaluate insurance requirements, and secure solutions aligned with the realities of international trade and maritime operations.',
      },
      {
        icon: MarketCapabilityIcon,
        title: 'Market Capability',
        desc: 'Access to specialist marine insurers supporting cargo, hull, logistics, offshore energy support, terminal operations, marine liabilities, and international transit exposures.',
      },
    ],
  },
  {
    eyebrow: 'AVIATION',
    title: 'Managing Risk Across\nComplex Energy Operations.',
    image: 'advocate-insurance/aviation',
    buttonLabel: 'Discuss Aviation Risk Exposure',
    buttonTo: '/industries/aviation',
    blocks: [
      {
        icon: ShieldCheck,
        title: 'Sector Challenges',
        desc: 'The aviation sector demands exceptional standards of safety, operational reliability, regulatory compliance, and asset protection. Organizations must manage risks involving aircraft, passengers, infrastructure, third-party liabilities, and operational continuity.',
      },
      {
        icon: Boxes,
        title: 'Risk Environment',
        desc: 'Airlines, airport operators, maintenance providers, aviation service companies, and ground handling organizations operate within highly regulated environments where operational interruptions can have immediate financial and reputational consequences.',
      },
      {
        icon: Users,
        title: 'AIB Approach',
        desc: 'AIB helps aviation organizations structure protection strategies that align with operational requirements, regulatory expectations, and long-term business objectives while maintaining access to specialist market expertise.',
      },
      {
        icon: MarketCapabilityIcon,
        title: 'Market Capability',
        desc: 'Access to specialist marine markets supporting cargo, hull, logistics, and offshore operations.',
      },
    ],
  },
  {
    eyebrow: 'ENGINEERING & INFRASTRUCTURE',
    title: 'Supporting Major Projects\nAnd Long-Term Development.',
    image: 'advocate-insurance/engineering-and-infrastructure',
    buttonLabel: 'Explore Infrastructure Risk Solutions',
    buttonTo: '/industries/engineering-infrastructure',
    blocks: [
      {
        icon: ShieldCheck,
        title: 'Sector Challenges',
        desc: 'Large-scale construction and infrastructure projects involve substantial capital investment, multiple stakeholders, complex contractual obligations, evolving project scopes, and demanding delivery timelines. Risk management is critical throughout the project lifecycle.',
      },
      {
        icon: Boxes,
        title: 'Risk Environment',
        desc: 'Engineering and infrastructure developments face exposures related to construction activities, contractor performance, equipment deployment, workforce safety, project delays, and operational commissioning.',
      },
      {
        icon: Users,
        title: 'AIB Approach',
        desc: 'We support developers, contractors, investors, and project owners through structured advisory, insurance programme design, market engagement, and claims advocacy tailored to project-specific requirements.',
      },
      {
        icon: MarketCapabilityIcon,
        title: 'Market Capability',
        desc: 'Access to specialist engineering and construction markets supporting major developments, infrastructure projects, contractor operations, plant and equipment, and operational transition risks.',
      },
    ],
  },
]

const whyAib = [
  {
    icon: Globe,
    title: 'Risk Advisory',
    desc: 'Providing clarity on exposures and risk management strategy.',
  },
  {
    icon: ShieldCheck,
    title: 'Market Execution',
    desc: 'Engaging markets to secure competitive terms and capacity.',
  },
  {
    icon: Users,
    title: 'Claims Advocacy',
    desc: 'Supporting recovery and protecting business continuity.',
  },
  {
    icon: Target,
    title: 'Global Capacity',
    desc: 'Access to specialist insurers in local and international markets.',
  },
  {
    icon: Landmark,
    title: 'Industry Expertise',
    desc: 'Deep sector knowledge that drives better risk outcomes.',
  },
]

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES"
        title={
          <>
            Supporting Complex
            <br />
            Industries
            <br />
            Across Critical Sectors.
          </>
        }
        description="AIB provides risk advisory, insurance placement, and claims advocacy services tailored to industries operating in complex, capital-intensive, and highly regulated environments."
        ctaLabel="Discuss Your Industry Risks"
        image="advocate-insurance/about-hero"
        contentClassName="-mt-8 md:-mt-12"
        titleClassName="mt-4 text-xl font-normal leading-[1.15] md:text-3xl lg:text-4xl"
        descriptionClassName="mt-5 text-xs leading-relaxed text-white/80 md:text-sm"
      />

      {/* INTRO */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-page mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="eyebrow">SECTOR EXPERTISE</p>
            <h2 className="mt-3 text-2xl md:text-4xl">Industry Knowledge Matters.</h2>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground md:text-sm">
              Every industry faces distinct operational challenges, regulatory obligations, and risk
              exposures. Our sector-focused approach helps clients secure protection strategies aligned
              with the realities of their operating environment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* INDUSTRY SECTIONS */}
      {industries.map((ind) => (
        <section
          key={ind.eyebrow}
          className="relative isolate overflow-hidden py-20 text-white md:py-28"
        >
          <div className="absolute inset-0 -z-10">
            <CldImage src={ind.image} alt="" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-navy-deep/80" />
          </div>
          <div className="container-page">
            <FadeIn className="max-w-2xl">
              <p className="eyebrow">{ind.eyebrow}</p>
              <h2 className="mt-3 whitespace-pre-line text-2xl md:text-4xl">{ind.title}</h2>
            </FadeIn>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ind.blocks.map((b, i) => (
                <FadeIn key={b.title} delay={i * 0.07}>
                  <div className="h-full rounded-sm border border-white/30 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-brand-red/50 hover:bg-white/10">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-sm">
                      <b.icon className="h-6 w-6 text-navy" />
                    </div>
                    <h3 className="mt-5 text-sm font-bold text-white">{b.title}</h3>
                    <p className="mt-3 text-xs leading-relaxed text-white/70">{b.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.3}>
              <Link
                href={ind.buttonTo}
                className="group mt-10 inline-flex items-center gap-2 rounded-sm border border-brand-red bg-navy-deep/80 px-6 py-3.5 text-xs font-semibold text-white transition-all hover:bg-brand-red"
              >
                {ind.buttonLabel}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeIn>
          </div>
        </section>
      ))}

      {/* WHY AIB */}
      <section className="bg-navy-deep py-20 text-white md:py-28">
        <div className="container-page">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">WHY AIB</p>
            <h2 className="mt-3 text-2xl md:text-4xl text-white">
              A Consistent Approach Across Complex Industries.
            </h2>
            <p className="mt-5 text-xs leading-relaxed text-white/70 md:text-sm">
              While each industry presents unique challenges, our disciplined approach remains
              consistent: understand exposure, structure protection, engage markets effectively, and
              support recovery when it matters most.
            </p>
          </FadeIn>
          <div className="mt-14 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-5">
            {whyAib.map((w, i) => (
              <FadeIn key={w.title} delay={i * 0.06}>
                <div className={i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white">
                    <w.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-sm font-bold text-white">{w.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">{w.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="CONSULTATION & ENGAGEMENT"
        title="Let's Discuss Your Risk Strategy."
        description="Engage with our team to explore risk advisory, insurance placement, and claims advocacy solutions tailored to your organization."
        ctaLabel="REQUEST CONSULTATION"
        image="advocate-insurance/industry-all-cta-background"
      />
    </>
  )
}

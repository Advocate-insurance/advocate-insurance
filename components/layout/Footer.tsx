import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Mail, Globe, Phone, MapPin } from 'lucide-react'

const SERVICES = [
  { label: 'Risk Advisory', href: '/services' },
  { label: 'Insurance Placement', href: '/services' },
  { label: 'Claims Advocacy', href: '/claims-advocacy' },
  { label: 'Global Market Access', href: '/services' },
]

const INDUSTRIES: { label: string; href: string }[] = [
  { label: 'Energy', href: '/industries/energy' },
  { label: 'Marine', href: '/industries/marine' },
  { label: 'Transport & Logistics', href: '/industries' },
  { label: 'Aviation', href: '/industries/aviation' },
  { label: 'Engineering & Infrastructure', href: '/industries/engineering-infrastructure' },
  { label: 'Manufacturing', href: '/industries' },
  { label: 'Trading', href: '/industries' },
]

const SOCIALS = [
  { Icon: Linkedin, href: 'https://www.linkedin.com/company/advocate-insurance-brokers-ltd/', label: 'LinkedIn' },
  { Icon: Mail, href: 'mailto:info@aibltd.insure', label: 'Email' },
  { Icon: Globe, href: 'https://aibltd.insure', label: 'Website' },
]

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.3fr_0.9fr_1.1fr_1.2fr]">
        {/* BRAND & BIO */}
        <div className="pr-4">
          <Link
            href="/"
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5"
            aria-label="Advocate Insurance Brokers home"
          >
            <Image
              src="/images/logo-aib.png"
              alt="Advocate Insurance Brokers"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
          </Link>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-white/70">
            Providing strategic risk advisory, insurance placement, global market access, and claims
            advocacy to help businesses protect their assets, manage risk, and operate with
            confidence.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-all hover:border-white hover:bg-white/10"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <div className="lg:border-l lg:border-white/10 lg:pl-10">
          <h4 className="mb-5 text-xs font-semibold tracking-[0.18em] text-white">SERVICES</h4>
          <ul className="space-y-3.5 text-xs">
            {SERVICES.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="text-white/70 transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* INDUSTRIES */}
        <div className="lg:border-l lg:border-white/10 lg:pl-10">
          <h4 className="mb-5 text-xs font-semibold tracking-[0.18em] text-white">INDUSTRIES</h4>
          <ul className="space-y-3.5 text-xs">
            {INDUSTRIES.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="text-white/70 transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div className="lg:border-l lg:border-white/10 lg:pl-10">
          <h4 className="mb-5 text-xs font-semibold tracking-[0.18em] text-white">CONTACT</h4>
          <ul className="space-y-4 text-xs text-white/70">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
              <a href="mailto:info@aibltd.insure" className="transition-colors hover:text-white">
                info@aibltd.insure
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
              <a href="tel:+2349131036089" className="transition-colors hover:text-white">
                +234 913 103 6089
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
              <a href="tel:+2348087281548" className="transition-colors hover:text-white">
                +234 808 728 1548
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
              <span className="leading-snug">
                Lagos, &amp; Port-
                <br />
                harcourt, Nigeria
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row">
          <p>&copy; 2026 AIB Enterprise Risk Advisory. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="/contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

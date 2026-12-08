import Link from 'next/link'
import Image from 'next/image'
import { CldImage } from 'next-cloudinary'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/animations/FadeIn'

interface CTASectionProps {
  eyebrow?: string
  title: string
  description?: string
  ctaLabel?: string
  ctaTo?: string
  secondaryCtaLabel?: string
  secondaryCtaTo?: string
  image?: string
}

export function CTASection({
  eyebrow = "Let's Discuss Your Risk Strategy",
  title,
  description,
  ctaLabel = 'Request Consultation',
  ctaTo = '/contact',
  secondaryCtaLabel,
  secondaryCtaTo = '/contact',
  image = '/images/hero-building.jpg',
}: CTASectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <div className="absolute inset-0 -z-10">
        {image.startsWith('/') ? (
          <Image src={image} alt="" fill className="object-cover opacity-40" sizes="100vw" />
        ) : (
          <CldImage src={image} alt="" fill className="object-cover opacity-40" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-navy-deep/70" />
      </div>
      <FadeIn className="container-page mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70">{eyebrow}</p>
        <h2 className="mt-4 text-2xl leading-tight md:text-4xl">{title}</h2>
        {description && <p className="mt-5 text-sm text-white/80 md:text-base">{description}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={ctaTo}
            className="group inline-flex items-center gap-2 rounded-sm bg-brand-red px-6 py-3.5 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-brand-red-hover"
          >
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          {secondaryCtaLabel && (
            <Link
              href={secondaryCtaTo}
              className="group inline-flex items-center gap-2 px-2 py-3.5 text-xs font-semibold text-white transition-colors hover:text-white/80"
            >
              {secondaryCtaLabel}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </FadeIn>
    </section>
  )
}

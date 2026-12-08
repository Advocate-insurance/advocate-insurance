'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { CldImage } from 'next-cloudinary'
import type { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description: string
  ctaLabel?: string
  ctaTo?: string
  image: string
  align?: 'left' | 'center'
  contentClassName?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaTo = '/contact',
  image,
  align = 'left',
  contentClassName = '',
  titleClassName = 'mt-4 text-2xl font-normal leading-[1.1] md:text-4xl lg:text-5xl',
  descriptionClassName = 'mt-6 text-sm leading-relaxed text-white/80 md:text-base',
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <div className="absolute inset-0 -z-10">
        {image.startsWith('/') ? (
          <Image src={image} alt="" fill priority className="object-cover opacity-50" sizes="100vw" />
        ) : (
          <CldImage src={image} alt="" fill priority className="object-cover opacity-50" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
      </div>

      <div className="container-page">
        <div
          className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${contentClassName}`}
        >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={titleClassName}
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={descriptionClassName}
        >
          {description}
        </motion.p>
        {ctaLabel && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8"
          >
            <Link
              href={ctaTo}
              className="group inline-flex items-center gap-2 rounded-sm bg-brand-red px-5 py-3 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-brand-red-hover"
            >
              {ctaLabel}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        )}
        </div>
      </div>
    </section>
  )
}

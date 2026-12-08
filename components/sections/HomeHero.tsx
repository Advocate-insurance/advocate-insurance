'use client'

import { motion } from 'framer-motion'
import { CldImage } from 'next-cloudinary'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const SECTORS = [
  { label: 'Energy', icon: '/icons/energy.svg' },
  { label: 'Marine', icon: '/icons/marine.svg' },
  { label: 'Aviation', icon: '/icons/aviation.svg' },
  { label: 'Engineering & Infrastructure', icon: '/icons/engineering and infrastructure..svg' },
]

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-navy-deep py-20 text-white md:py-28">
      <div className="absolute inset-0 -z-10">
        <CldImage
          src="advocate-insurance/hero-section-home"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-transparent" />
      </div>
      <div className="container-page">
        <div className="max-w-3xl -mt-8 md:-mt-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          Specialist Risk Advisory &bull; Placement &bull; Claims
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 text-2xl font-normal leading-[1.1] md:text-4xl lg:text-5xl"
        >
          Strategic Risk
          <br />
          Advisory for
          <br />
          <span className="text-brand-red">Complex Industries.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-5 max-w-xl text-xs text-white/85 md:text-sm"
        >
          We partner with organisations across energy, marine, aviation, and engineering
          infrastructure to structure technically sound insurance and risk transfer programmes,
          backed by regulatory-first governance and disciplined market execution.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-7 flex flex-wrap gap-x-5 gap-y-2"
        >
          {SECTORS.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/60"
            >
              <Image src={s.icon} alt="" width={12} height={12} className="h-3 w-3" />
              {s.label}
            </span>
          ))}
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-5 font-serif text-base text-white md:text-lg"
        >
          Beyond Insurance. Into Assurance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-sm bg-brand-red px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover"
          >
            Request Consultation{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-sm border border-brand-red px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            Discuss Risk Exposure
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
        </div>
      </div>
    </section>
  )
}

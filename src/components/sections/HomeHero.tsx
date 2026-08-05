"use client";

import { motion } from "framer-motion";
import { ArrowRight, Droplets, Thermometer } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-section">
      {/* Ambient aqua glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full bg-mist blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[480px] h-[480px] rounded-full bg-aqua/10 blur-3xl" />
        <svg
          className="absolute bottom-0 left-0 w-full h-16 text-white"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,24 C360,52 720,4 1440,32 L1440,60 L0,60 Z" />
        </svg>
      </div>

      <div className="max-container relative z-10 pt-16 pb-20 lg:pt-24 lg:pb-28 min-h-[620px] lg:min-h-[calc(100svh-80px)] flex items-center">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 rounded-[6px] border border-aqua/20 bg-mist px-3 py-1.5 text-xs font-semibold text-ink mb-7">
              <Droplets className="w-3.5 h-3.5 text-aqua" />
              <span>Trusted since 2014</span>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-heading font-semibold tracking-tight text-ink leading-[1.05] mb-6">
              Complete water solutions,
              <span className="block text-aqua">under one roof</span>
            </h1>

            <p className="text-lg text-secondary leading-relaxed mb-9 max-w-lg">
              From stainless steel tanks to advanced filtration systems, we
              deliver end-to-end water solutions for residential, commercial,
              and industrial needs.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="press inline-flex items-center gap-2 rounded-button bg-ink px-7 py-4 text-sm font-semibold text-white hover:bg-deep"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="press inline-flex items-center gap-2 rounded-button border-2 border-ink/15 bg-white/70 px-7 py-4 text-sm font-semibold text-ink hover:border-ink backdrop-blur-sm"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>

          {/* Right - Layered photo composition */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main large image */}
            <div className="relative rounded-card overflow-hidden h-72 lg:h-80 shadow-card">
              <Image
                src="https://picsum.photos/seed/ss-tank/1600/1200"
                alt="Stainless steel water tank installation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-tile bg-white/90 backdrop-blur px-3 py-2 shadow-card">
                <Droplets className="w-4 h-4 text-aqua" />
                <span className="text-xs font-semibold text-ink">
                  SS Tanks · 100–50,000 L
                </span>
              </div>
            </div>

            {/* Overlapping small image - pump */}
            <div className="relative -mt-10 ml-auto mr-0 w-40 lg:w-48 rounded-tile overflow-hidden h-28 shadow-card-hover lg:-mt-14 lg:mr-6">
              <Image
                src="https://picsum.photos/seed/pump-unit/800/600"
                alt="Pressure pump unit"
                fill
                sizes="200px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white">
                Pressure pumps
              </span>
            </div>

            {/* Overlapping small image - filter */}
            <div className="relative w-40 lg:w-48 rounded-tile overflow-hidden h-28 shadow-card-hover lg:-mt-6 lg:ml-16 mt-3">
              <Image
                src="https://picsum.photos/seed/filter-unit/800/600"
                alt="Water filtration unit"
                fill
                sizes="200px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white">
                Water filters
              </span>
            </div>

            {/* Heat pump strip */}
            <div className="relative mt-3 rounded-tile overflow-hidden h-16 lg:-mt-8 lg:mr-24 lg:ml-auto lg:w-2/3 shadow-card">
              <Image
                src="https://picsum.photos/seed/heat-pump/800/400"
                alt="Energy efficient heat pump"
                fill
                sizes="400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-ink/20" />
              <div className="absolute inset-0 flex items-center gap-3 px-4">
                <Thermometer className="w-4 h-4 text-aqua" />
                <span className="text-xs font-semibold text-white">
                  Heat pumps · energy efficient
                </span>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -top-4 -right-2 lg:-right-4 rounded-tile bg-white/95 backdrop-blur px-4 py-3 shadow-card-hover">
              <div className="tabular font-heading text-2xl font-semibold text-ink leading-none">
                10+
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-secondary mt-1">
                years experience
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

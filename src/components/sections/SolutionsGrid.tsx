"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  Waves,
  Wind,
  Filter,
  Thermometer,
  Bath,
  CloudRain,
  Recycle,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Solution {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  desc: string;
  href: string;
  size: string;
  image?: string;
}

const solutions: Solution[] = [
  {
    icon: Droplets,
    label: "Water Tanks",
    desc: "Stainless steel & FRP tanks from 100 to 50,000 liters",
    href: "/products#water-tanks",
    size: "lg:col-span-7",
    image: "ss-tank",
  },
  {
    icon: Waves,
    label: "Swimming Pools",
    desc: "Design, construction & maintenance",
    href: "/products#swimming-pools",
    size: "lg:col-span-5",
    image: "pool-build",
  },
  {
    icon: Wind,
    label: "Pumps",
    desc: "Pressure pumps & boosters",
    href: "/products#pressure-pumps",
    size: "lg:col-span-4",
  },
  {
    icon: Filter,
    label: "Water Filters",
    desc: "RO, UV & advanced filtration",
    href: "/products#water-filters",
    size: "lg:col-span-4",
  },
  {
    icon: Thermometer,
    label: "Heat Pumps",
    desc: "Energy-efficient heating",
    href: "/products#heat-pumps",
    size: "lg:col-span-4",
  },
  {
    icon: Bath,
    label: "Steam & Sauna",
    desc: "Premium steam bath & sauna rooms",
    href: "/products#steam-bath",
    size: "lg:col-span-6",
    image: "steam-room",
  },
  {
    icon: CloudRain,
    label: "Water Harvesting",
    desc: "Rainwater capture & recharge",
    href: "/products#water-harvesting",
    size: "lg:col-span-3",
  },
  {
    icon: Recycle,
    label: "STP Solutions",
    desc: "Sewage treatment plants",
    href: "/products#stp-solutions",
    size: "lg:col-span-3",
  },
];

export default function SolutionsGrid() {
  return (
    <section className="py-20 lg:py-28 bg-section">
      <div className="max-container">
        {/* Section Header — left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              What we do
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-ink">
              Every drop of your water, handled
            </h2>
            <p className="mt-4 text-secondary leading-relaxed">
              Comprehensive water solutions tailored to residential, commercial,
              and industrial requirements.
            </p>
          </div>
          <Link
            href="/products"
            className="press shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:gap-3 transition-all"
          >
            View all products
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const isFeature = !!solution.image;

            return (
              <motion.div
                key={solution.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                className={solution.size}
              >
                {isFeature ? (
                  /* Feature tile — masked photo */
                  <Link
                    href={solution.href}
                    className="group relative block overflow-hidden rounded-card h-64 lg:h-80 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                  >
                    <Image
                      src={`https://picsum.photos/seed/${solution.image}/1600/1200`}
                      alt={solution.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/5" />
                    <div className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-end">
                      <div className="w-12 h-12 rounded-tile bg-white/15 backdrop-blur flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl lg:text-2xl font-heading font-semibold text-white">
                        {solution.label}
                      </h3>
                      <p className="mt-1.5 text-sm text-white/70 max-w-md">
                        {solution.desc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300">
                        Explore
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ) : (
                  /* Compact tile */
                  <Link
                    href={solution.href}
                    className="group block bg-white rounded-card p-6 lg:p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full"
                  >
                    <div className="w-12 h-12 rounded-tile bg-mist flex items-center justify-center mb-5 group-hover:bg-ink transition-colors duration-300">
                      <Icon className="w-6 h-6 text-aqua group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-heading font-semibold text-ink group-hover:text-ink">
                      {solution.label}
                    </h3>
                    <p className="text-sm text-secondary mt-1.5 leading-relaxed">
                      {solution.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-aqua opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

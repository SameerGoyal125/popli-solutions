"use client";

import { motion } from "framer-motion";
import { ArrowRight, Droplets, Waves, Wind, Filter } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const products = [
  {
    number: "01",
    title: "Stainless Steel Tanks",
    description:
      "Premium SS tanks from 100 to 50,000 liters. Corrosion-resistant, durable, and ISI certified.",
    icon: Droplets,
    image: "ss-tank",
  },
  {
    number: "02",
    title: "Swimming Pools",
    description:
      "Custom-designed residential and commercial pools with advanced filtration systems.",
    icon: Waves,
    image: "pool-build",
  },
  {
    number: "03",
    title: "Pressure Pumps",
    description:
      "High-performance pressure pumps and booster systems for consistent water pressure.",
    icon: Wind,
    image: "pump-unit",
  },
  {
    number: "04",
    title: "Water Filters",
    description:
      "Advanced RO, UV, and multi-stage filtration systems for pure and safe drinking water.",
    icon: Filter,
    image: "filter-unit",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 lg:mb-20"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Featured products
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-ink">
              Built to last, backed by service
            </h2>
            <p className="mt-4 text-secondary max-w-xl leading-relaxed">
              Engineered for performance and durability, installed by people
              who stand behind their work.
            </p>
          </div>
          <Link
            href="/products"
            className="press shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:gap-3 transition-all"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Editorial alternating rows */}
        <div className="space-y-16 lg:space-y-24">
          {products.map((product, index) => {
            const Icon = product.icon;
            const imageLeft = index % 2 === 0;
            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center"
              >
                {/* Image */}
                <div
                  className={`relative rounded-card overflow-hidden h-64 lg:h-80 shadow-card ${
                    imageLeft ? "" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={`https://picsum.photos/seed/${product.image}/1600/1200`}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-tile bg-white/90 backdrop-blur flex items-center justify-center shadow-card">
                    <Icon className="w-6 h-6 text-ink" />
                  </div>
                </div>

                {/* Copy */}
                <div className={imageLeft ? "" : "lg:order-1"}>
                  <span className="tabular text-xs font-semibold tracking-[0.2em] text-aqua">
                    {product.number}
                  </span>
                  <h3 className="mt-2 text-2xl lg:text-3xl font-heading font-semibold tracking-tight text-ink">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-secondary leading-relaxed max-w-md">
                    {product.description}
                  </p>
                  <Link
                    href="/products"
                    className="press mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:gap-2.5 transition-all"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

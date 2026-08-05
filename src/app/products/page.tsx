"use client";

import { useState } from "react";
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
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const categories = [
  { id: "water-tanks", label: "Water Tanks", icon: Droplets },
  { id: "swimming-pools", label: "Swimming Pools", icon: Waves },
  { id: "pressure-pumps", label: "Pressure Pumps", icon: Wind },
  { id: "water-filters", label: "Water Filters", icon: Filter },
  { id: "heat-pumps", label: "Heat Pumps", icon: Thermometer },
  { id: "steam-bath", label: "Steam Bath", icon: Bath },
  { id: "sauna-bath", label: "Sauna Bath", icon: Bath },
  { id: "water-harvesting", label: "Water Harvesting", icon: CloudRain },
  { id: "stp-solutions", label: "STP Solutions", icon: Recycle },
];

const imageSeeds: Record<string, string> = {
  "water-tanks": "ss-tank",
  "swimming-pools": "pool-build",
  "pressure-pumps": "pump-unit",
  "water-filters": "filter-unit",
  "heat-pumps": "heat-pump",
  "steam-bath": "steam-room",
  "sauna-bath": "sauna-room",
  "water-harvesting": "rain-harvest",
  "stp-solutions": "stp-plant",
};

const productData: Record<
  string,
  { title: string; description: string; features: string[] }
> = {
  "water-tanks": {
    title: "Stainless Steel Water Tanks",
    description:
      "Premium quality stainless steel water tanks designed for durability and hygiene. Available in various capacities from 100 to 50,000 liters, our tanks are corrosion-resistant, easy to install, and come with ISI certification.",
    features: [
      "SS-304 & SS-316 food-grade stainless steel",
      "Range from 100 to 50,000 liters",
      "Corrosion and rust resistant",
      "ISI certified quality",
      "Easy installation and maintenance",
      "10-year warranty",
    ],
  },
  "swimming-pools": {
    title: "Swimming Pools",
    description:
      "Custom-designed swimming pools for residential, commercial, and hospitality sectors. We provide end-to-end solutions including design, construction, filtration systems, and maintenance services.",
    features: [
      "Custom designs for any space",
      "Advanced filtration systems",
      "Energy-efficient pumps",
      "LED lighting options",
      "Heating systems available",
      "Regular maintenance packages",
    ],
  },
  "pressure-pumps": {
    title: "Pressure Pumps",
    description:
      "High-performance pressure pumps and booster systems designed to deliver consistent water pressure for residential and commercial applications. Energy-efficient and built to last.",
    features: [
      "Automatic pressure control",
      "Energy-efficient motors",
      "Quiet operation",
      "Corrosion-resistant body",
      "Thermal overload protection",
      "2-year warranty",
    ],
  },
  "water-filters": {
    title: "Water Filters & Purification Systems",
    description:
      "Advanced water filtration and purification systems using RO, UV, and multi-stage filtration technology. Ensure pure, safe, and great-tasting water for your home or business.",
    features: [
      "RO + UV + UF multi-stage filtration",
      "Removes 99.9% contaminants",
      "TDS control technology",
      "Smart auto-flush system",
      "Food-grade plastic components",
      "Annual maintenance contracts",
    ],
  },
  "heat-pumps": {
    title: "Heat Pumps",
    description:
      "Energy-efficient heat pump systems for water heating, pool heating, and space heating. Our heat pumps use advanced inverter technology for optimal performance and energy savings.",
    features: [
      "Inverter compressor technology",
      "COP up to 5.0 (500% efficiency)",
      "Smart temperature control",
      "Quiet operation (45 dB)",
      "Eco-friendly refrigerant",
      "Suitable for pools & homes",
    ],
  },
  "steam-bath": {
    title: "Steam Bath Systems",
    description:
      "Premium steam bath systems for luxurious spa experiences at home or in commercial settings. Features digital controls, rapid steam generation, and safety sensors.",
    features: [
      "Digital touch control panel",
      "Rapid steam generation",
      "Auto-cleaning system",
      "Aromatherapy compatible",
      "Safety auto shut-off",
      "Compact design",
    ],
  },
  "sauna-bath": {
    title: "Sauna Bath Systems",
    description:
      "Traditional and infrared sauna rooms crafted from premium materials. Experience the ultimate relaxation with our professionally installed sauna solutions.",
    features: [
      "Cedar & hemlock wood construction",
      "Infrared and traditional options",
      "Digital temperature control",
      "LED mood lighting",
      "Built-in audio system",
      "Quick heat-up time",
    ],
  },
  "water-harvesting": {
    title: "Water Harvesting Systems",
    description:
      "Complete rainwater harvesting solutions for residential and commercial properties. Capture, filter, and store rainwater for sustainable water management.",
    features: [
      "Rooftop harvesting systems",
      "Underground storage tanks",
      "Advanced filtration units",
      "Groundwater recharge systems",
      "Custom designs for any property",
      "Government subsidy eligible",
    ],
  },
  "stp-solutions": {
    title: "STP Solutions",
    description:
      "Sewage treatment plant solutions for residential complexes, commercial buildings, and industrial facilities. Meet environmental compliance with our efficient treatment systems.",
    features: [
      "MBBR & SBR technology",
      "Zero liquid discharge options",
      "Compact footprint design",
      "Low energy consumption",
      "Remote monitoring capability",
      "CPCB compliant",
    ],
  },
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("water-tanks");

  const activeProduct = productData[activeCategory];
  const ActiveIcon =
    categories.find((c) => c.id === activeCategory)?.icon ?? Droplets;

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-deep text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute -top-24 right-[10%] w-96 h-96 rounded-full bg-aqua/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="max-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Products
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-heading font-semibold tracking-tight">
              Our Products
            </h1>
            <p className="mt-4 max-w-2xl text-white/70 text-lg">
              Comprehensive range of premium water solutions for every need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-container">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:w-72 shrink-0"
            >
              <div className="lg:sticky lg:top-28 bg-section rounded-card overflow-hidden">
                <div className="p-4 bg-ink text-white">
                  <h3 className="font-heading font-semibold text-sm">
                    Categories
                  </h3>
                </div>
                <nav className="p-2">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-tile text-sm font-medium transition-all duration-200 text-left ${
                          isActive
                            ? "bg-ink text-white"
                            : "text-secondary hover:bg-white hover:text-ink"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>

            {/* Product Detail */}
            <div className="flex-1">
              {activeProduct && (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="grid lg:grid-cols-2 gap-8 mb-8">
                    {/* Product Image */}
                    <div className="relative rounded-card overflow-hidden h-72 lg:h-96 shadow-card">
                      <Image
                        src={`https://picsum.photos/seed/${imageSeeds[activeCategory]}/1600/1200`}
                        alt={activeProduct.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-14 h-14 rounded-tile bg-white/90 backdrop-blur flex items-center justify-center shadow-card">
                        <ActiveIcon className="w-7 h-7 text-ink" />
                      </div>
                      <span className="absolute bottom-5 right-4 rounded-tile bg-ink/70 backdrop-blur text-white text-xs font-semibold px-3 py-1.5">
                        {activeProduct.title}
                      </span>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-center">
                      <h2 className="text-2xl md:text-3xl font-heading font-semibold tracking-tight text-ink mb-4">
                        {activeProduct.title}
                      </h2>
                      <p className="text-secondary leading-relaxed mb-6">
                        {activeProduct.description}
                      </p>

                      <div className="space-y-2.5 mb-8">
                        {activeProduct.features.map((feature) => (
                          <div key={feature} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-mist flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-aqua" />
                            </div>
                            <span className="text-sm text-text-primary">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Link
                        href="/contact"
                        className="press inline-flex items-center gap-2 rounded-button bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-deep w-fit"
                      >
                        Enquire Now
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* All Products Grid */}
              <div className="mt-16">
                <h3 className="text-xl font-heading font-semibold text-ink mb-6">
                  Browse All Products
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`press flex flex-col items-center gap-2 p-5 rounded-card border transition-all duration-200 ${
                          isActive
                            ? "bg-ink text-white border-ink shadow-card"
                            : "bg-section text-text-primary border-transparent hover:border-aqua/40 hover:shadow-card"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="text-xs font-semibold text-center">
                          {cat.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 lg:py-24 bg-deep text-white overflow-hidden">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-aqua/15 blur-3xl pointer-events-none" />
        <div className="max-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Expert advice
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight">
              Need help choosing?
            </h2>
            <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
              Our experts can help you select the right product for your needs.
            </p>
            <Link
              href="/contact"
              className="press mt-8 inline-flex items-center gap-2 rounded-button bg-white px-8 py-4 text-sm font-bold text-ink hover:bg-mist"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

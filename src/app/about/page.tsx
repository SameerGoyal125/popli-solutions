"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Heart,
  Target,
  Award,
  Users,
  Wrench,
  HeadphonesIcon,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const timeline = [
  {
    year: "2014",
    title: "Founded",
    description: "Popli Solutions established with a vision to provide premium water solutions.",
  },
  {
    year: "2016",
    title: "Expansion",
    description: "Expanded operations to serve residential and commercial clients across Delhi NCR.",
  },
  {
    year: "2018",
    title: "Product Range",
    description: "Launched comprehensive product line including tanks, pumps, and filtration systems.",
  },
  {
    year: "2020",
    title: "ISO Certification",
    description: "Achieved ISO 9001:2015 certification for quality management systems.",
  },
  {
    year: "2023",
    title: "Pan-India Presence",
    description: "Extended services to 15+ states with 500+ successful projects completed.",
  },
  {
    year: "2025",
    title: "Innovation Hub",
    description: "Opened R&D center focused on sustainable water solutions and smart technologies.",
  },
];

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To deliver world-class water solutions that enhance quality of life while promoting water conservation and sustainability.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To become India's most trusted water solutions company, known for innovation, quality, and exceptional service.",
  },
  {
    icon: Heart,
    title: "Values",
    description:
      "Integrity, quality, customer-centricity, and environmental responsibility guide everything we do.",
  },
];

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Projects Completed" },
  { icon: Wrench, value: "50+", label: "Expert Technicians" },
  { icon: HeadphonesIcon, value: "24/7", label: "Support Available" },
];

export default function AboutPage() {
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
              Our story
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-heading font-semibold tracking-tight">
              About Us
            </h1>
            <p className="mt-4 max-w-2xl text-white/70 text-lg">
              Learn about our journey, mission, and commitment to providing
              premium water solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
                Who we are
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-heading font-semibold tracking-tight text-ink mb-6">
                India&apos;s trusted water solutions provider
              </h2>
              <p className="text-secondary leading-relaxed mb-4">
                Popli Solutions has been at the forefront of the water
                solutions industry since 2014, providing premium quality
                products and services to residential, commercial, and
                industrial clients across India.
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                From stainless steel water tanks to advanced water treatment
                systems, we offer comprehensive solutions designed to meet the
                highest standards of quality, durability, and performance.
              </p>
              <Link
                href="/products"
                className="press inline-flex items-center gap-2 rounded-button bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-deep"
              >
                Explore Our Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-card overflow-hidden shadow-card-hover h-80 lg:h-96">
                <Image
                  src="https://picsum.photos/seed/team-water/1600/1200"
                  alt="Popli Solutions team on site"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 left-6 bg-white rounded-tile shadow-card-hover px-5 py-4">
                <div className="tabular font-heading text-2xl font-semibold text-ink leading-none">
                  Since 2014
                </div>
                <div className="mt-1 text-xs text-secondary">
                  500+ projects delivered
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 bg-section">
        <div className="max-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-tile bg-mist flex items-center justify-center">
                    <Icon className="w-6 h-6 text-aqua" />
                  </div>
                  <div className="tabular font-heading text-3xl font-semibold text-ink mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-secondary">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              What drives us
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-ink">
              Our core principles
            </h2>
            <p className="mt-4 text-secondary leading-relaxed">
              Driven by purpose, guided by values.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-section rounded-card p-8 hover:bg-mist transition-colors duration-300"
                >
                  <div className="w-14 h-14 rounded-tile bg-white shadow-card flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-aqua" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-ink mb-3">
                    {item.title}
                  </h3>
                  <p className="text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 lg:py-28 bg-section">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Milestones
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-ink">
              Our journey
            </h2>
            <p className="mt-4 text-secondary leading-relaxed">
              Milestones that have shaped our story.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 p-6 rounded-card bg-white shadow-card ${
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <span className="tabular font-heading font-semibold text-aqua text-sm">
                      {item.year}
                    </span>
                    <h3 className="text-lg font-heading font-semibold text-ink mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-secondary">
                      {item.description}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-ink border-4 border-white shadow z-10" />

                  {/* Spacer for alignment */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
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
              Let&apos;s talk
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight">
              Want to work with us?
            </h2>
            <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
              Get in touch to discuss your water solutions requirements.
            </p>
            <Link
              href="/contact"
              className="press mt-8 inline-flex items-center gap-2 rounded-button bg-white px-8 py-4 text-sm font-bold text-ink hover:bg-mist"
            >
              Contact Us Today
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

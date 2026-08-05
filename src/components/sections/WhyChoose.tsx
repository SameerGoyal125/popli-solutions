"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck, Wrench, HeadphonesIcon } from "lucide-react";

const reasons = [
  {
    icon: CalendarCheck,
    title: "10+ Years Experience",
    description:
      "Over a decade of expertise delivering premium water solutions across India.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "Only the highest quality materials and components in every installation.",
  },
  {
    icon: Wrench,
    title: "Expert Installation",
    description:
      "Certified technicians ensure flawless installation and setup for every product.",
  },
  {
    icon: HeadphonesIcon,
    title: "After Sales Support",
    description:
      "Comprehensive maintenance and support to keep your systems running smoothly.",
  },
];

const stats = [
  { value: "10+", label: "Years experience" },
  { value: "500+", label: "Projects completed" },
  { value: "50+", label: "Expert technicians" },
];

export default function WhyChoose() {
  return (
    <section className="relative py-20 lg:py-28 bg-ink text-white overflow-hidden">
      {/* Ambient aqua glow */}
      <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-aqua/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-32 w-[420px] h-[420px] rounded-full bg-aqua/5 blur-3xl pointer-events-none" />

      <div className="max-container relative z-10">
        <div className="grid lg:grid-cols-5 gap-14 lg:gap-16">
          {/* Left — statement + stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Why Popli
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight leading-[1.1]">
              Built on a decade of water expertise
            </h2>
            <p className="mt-5 text-white/70 leading-relaxed">
              Every project is delivered with the same discipline: quality
              materials, certified installation, and support that outlasts the
              warranty.
            </p>

            <div className="mt-10 grid grid-cols-3 divide-x divide-white/10">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <div className="tabular font-heading text-3xl font-semibold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — stacked reasons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3 divide-y divide-white/10"
          >
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                  className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                >
                  <div className="w-12 h-12 shrink-0 rounded-tile bg-white/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-aqua" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-lg">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/65 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

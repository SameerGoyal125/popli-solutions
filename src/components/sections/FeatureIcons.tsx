"use client";

import { motion } from "framer-motion";
import { Droplets, ShieldCheck, Cpu, Award } from "lucide-react";

const features = [
  {
    icon: Droplets,
    label: "Pure",
    description: "100% pure water solutions",
  },
  {
    icon: ShieldCheck,
    label: "Reliable",
    description: "Trusted quality standards",
  },
  {
    icon: Cpu,
    label: "Advanced",
    description: "Latest technology",
  },
  {
    icon: Award,
    label: "Premium",
    description: "Top-grade materials",
  },
];

export default function FeatureIcons() {
  return (
    <section className="py-10 bg-white border-b border-border">
      <div className="max-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-border">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-center gap-4 px-2 py-4 lg:px-8"
              >
                <div className="w-11 h-11 shrink-0 rounded-tile bg-mist flex items-center justify-center">
                  <Icon className="w-5 h-5 text-aqua" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">
                    {feature.label}
                  </span>
                  <span className="block text-xs text-secondary mt-0.5 truncate">
                    {feature.description}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="relative py-20 lg:py-24 bg-deep text-white overflow-hidden">
      {/* Ambient aqua glow */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-aqua/15 blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent" />
      {/* Faint wave accent */}
      <svg
        className="absolute top-8 left-8 w-40 h-10 text-aqua/10"
        viewBox="0 0 160 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 20 C 20 8, 40 8, 60 20 S 100 32, 120 20 S 150 8, 160 14"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="max-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
            Free consultation
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight">
            Let&apos;s design your water system
          </h2>
          <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
            Get in touch with our experts for a free consultation and a quote
            tailored to your needs.
          </p>
          <Link
            href="/contact"
            className="press mt-8 inline-flex items-center gap-2 rounded-button bg-white px-8 py-4 text-sm font-bold text-ink hover:bg-mist"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

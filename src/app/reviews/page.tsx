"use client";

import { motion } from "framer-motion";
import { Star, Quote, ArrowRight, Building2, Home, Hotel } from "lucide-react";
import Link from "next/link";

const reviews = [
  {
    name: "Rajesh Kumar",
    location: "Delhi",
    rating: 5,
    text: "Excellent service. Installed a 2000L SS water tank and pressure pump. The team was professional and completed the installation in one day. Highly recommended.",
    project: "Water Tank Installation",
  },
  {
    name: "Priya Sharma",
    location: "Gurugram",
    rating: 5,
    text: "We got our swimming pool designed and built by Popli Solutions. The quality of work is outstanding. The filtration system works perfectly.",
    project: "Swimming Pool Construction",
  },
  {
    name: "Amit Singh",
    location: "Noida",
    rating: 5,
    text: "Installed a complete water filtration system for our factory. The team did a thorough assessment and provided the perfect solution. Great after-sales support too.",
    project: "Industrial Water Filter",
  },
  {
    name: "Sunil Mehta",
    location: "Faridabad",
    rating: 4,
    text: "Very happy with the heat pump installation. It's been running efficiently for over a year now. The energy savings are noticeable. Would definitely recommend.",
    project: "Heat Pump Installation",
  },
  {
    name: "Anita Verma",
    location: "Ghaziabad",
    rating: 5,
    text: "The steam bath installation at our home is amazing. Professional team, quality products, and excellent customer service. Popli Solutions delivered exactly what they promised.",
    project: "Steam Bath Installation",
  },
  {
    name: "Vikram Patel",
    location: "Delhi",
    rating: 5,
    text: "We engaged Popli Solutions for our residential complex STP. They designed an efficient system that meets all environmental norms. Very satisfied with their expertise.",
    project: "STP Installation",
  },
];

const projectGallery = [
  { icon: Building2, label: "Commercial Projects", count: "150+" },
  { icon: Home, label: "Residential Projects", count: "250+" },
  { icon: Hotel, label: "Hospitality Projects", count: "75+" },
  { icon: Building2, label: "Industrial Projects", count: "50+" },
];

export default function ReviewsPage() {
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
              Reviews
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-heading font-semibold tracking-tight">
              Customer Reviews
            </h1>
            <p className="mt-4 max-w-2xl text-white/70 text-lg">
              Hear from our satisfied customers about their experience with
              Popli Solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="py-16 bg-white border-b border-border">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-aqua text-aqua" />
              ))}
            </div>
            <div className="tabular font-heading text-5xl font-semibold text-ink mb-2">
              4.9 / 5.0
            </div>
            <p className="text-secondary">
              Based on 500+ reviews from our valued customers
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 lg:py-28 bg-section">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-ink">
              What our customers say
            </h2>
            <p className="mt-4 text-secondary leading-relaxed">
              Real feedback from real customers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                className="bg-white rounded-card p-6 hover:bg-mist transition-colors duration-300"
              >
                <Quote className="w-8 h-8 text-aqua/25 mb-4" />
                <div className="flex items-center gap-0.5 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-aqua text-aqua" />
                  ))}
                </div>
                <p className="text-sm text-secondary leading-relaxed mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-ink text-sm">
                    {review.name}
                  </p>
                  <p className="text-xs text-secondary">{review.location}</p>
                  <p className="text-xs text-aqua font-medium mt-1">
                    {review.project}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
              Track record
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-heading font-semibold tracking-tight text-ink">
              Projects gallery
            </h2>
            <p className="mt-4 text-secondary leading-relaxed">
              Our track record speaks for itself.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {projectGallery.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="text-center p-6 rounded-card bg-mist"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-tile bg-white shadow-card flex items-center justify-center">
                    <Icon className="w-7 h-7 text-aqua" />
                  </div>
                  <div className="tabular font-heading text-2xl font-semibold text-ink mb-1">
                    {item.count}
                  </div>
                  <div className="text-sm text-secondary">{item.label}</div>
                </motion.div>
              );
            })}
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
              Feedback
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight">
              Share your experience
            </h2>
            <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
              We value your feedback. Let us know how we did.
            </p>
            <Link
              href="/contact"
              className="press mt-8 inline-flex items-center gap-2 rounded-button bg-white px-8 py-4 text-sm font-bold text-ink hover:bg-mist"
            >
              Write a Review
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

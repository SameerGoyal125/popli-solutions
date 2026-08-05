"use client";

import { motion } from "framer-motion";
import { Building2, Home, Hotel, Factory, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    title: "Residential Complex Water System",
    category: "Residential",
    description:
      "Complete water supply system installation for a 200-apartment complex including SS tanks, pressure pumps, and filtration.",
    icon: Home,
    image: "residential-water",
  },
  {
    title: "Hotel Swimming Pool & Spa",
    category: "Hospitality",
    description:
      "Design and construction of a luxury swimming pool with heat pump, steam bath, and sauna for a 5-star hotel.",
    icon: Hotel,
    image: "hotel-pool",
  },
  {
    title: "Industrial STP Plant",
    category: "Industrial",
    description:
      "Installation of a 500 KLD sewage treatment plant for a manufacturing facility with zero liquid discharge.",
    icon: Factory,
    image: "industrial-stp",
  },
  {
    title: "Commercial Building Water Solution",
    category: "Commercial",
    description:
      "Integrated water solution for a 15-story commercial tower including harvesting system and booster pumps.",
    icon: Building2,
    image: "commercial-tower",
  },
  {
    title: "School Water Purification Project",
    category: "Institutional",
    description:
      "Installation of large-scale RO water purification system ensuring safe drinking water for 2,000+ students.",
    icon: Building2,
    image: "school-ro",
  },
  {
    title: "Residential Township STP",
    category: "Infrastructure",
    description:
      "Design and installation of a decentralized STP system for a 500-home township with recycling capabilities.",
    icon: Factory,
    image: "township-stp",
  },
  {
    title: "Luxury Villa Pool & Spa",
    category: "Residential",
    description:
      "Custom swimming pool, steam bath, and sauna installation for a luxury villa with smart control systems.",
    icon: Home,
    image: "villa-pool",
  },
  {
    title: "Hospital Water Treatment Plant",
    category: "Healthcare",
    description:
      "Comprehensive water treatment and purification system for a 300-bed hospital with emergency backup.",
    icon: Building2,
    image: "hospital-plant",
  },
];

export default function ProjectsPage() {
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
              Our work
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-heading font-semibold tracking-tight">
              Our Projects
            </h1>
            <p className="mt-4 max-w-2xl text-white/70 text-lg">
              Successful water solutions projects across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-28 bg-section">
        <div className="max-container">
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 2) * 0.1 }}
                  className="group bg-white rounded-card overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={`https://picsum.photos/seed/${project.image}/1600/900`}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-tile bg-ink/70 backdrop-blur text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5">
                      {project.category}
                    </span>
                    <div className="absolute bottom-4 left-4 w-10 h-10 rounded-tile bg-white/90 backdrop-blur flex items-center justify-center shadow-card">
                      <Icon className="w-5 h-5 text-ink" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-ink mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {project.description}
                    </p>
                  </div>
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
              Let&apos;s build
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
              Let us help you with your water solutions requirements.
            </p>
            <Link
              href="/contact"
              className="press mt-8 inline-flex items-center gap-2 rounded-button bg-white px-8 py-4 text-sm font-bold text-ink hover:bg-mist"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

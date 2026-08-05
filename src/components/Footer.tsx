import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact Us", href: "/contact" },
];

const productLinks = [
  "Water Tanks",
  "Swimming Pools",
  "Pressure Pumps",
  "Water Filters",
  "Heat Pumps",
  "Steam & Sauna",
];

export default function Footer() {
  return (
    <footer className="relative bg-deep text-white">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent" />
      <div className="max-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Company Info + Contact */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-tile bg-white/10">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-heading font-semibold tracking-tight text-white">
                  Popli Solutions
                </span>
                <span className="block text-[10px] font-medium text-white/60 uppercase tracking-[0.18em]">
                  Complete Water Solutions
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mt-5 max-w-sm">
              Your trusted partner for premium water solutions. We deliver
              quality, reliability, and innovation in every project.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-aqua mt-0.5 shrink-0" />
                <span className="text-sm text-white/70">
                  Plot 17, Sector 12, Gurugram, Haryana 122001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-aqua shrink-0" />
                <span className="text-sm text-white/70">+91 98110 45231</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-aqua shrink-0" />
                <span className="text-sm text-white/70">
                  info@poplisolutions.com
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-heading font-semibold text-white mb-5 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-heading font-semibold text-white mb-5 tracking-wide">
              Our Products
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((item) => (
                <li key={item}>
                  <Link
                    href="/products"
                    className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Popli Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-xs text-white/50 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-white/50 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

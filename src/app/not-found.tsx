import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-section">
      <div className="absolute -top-24 right-[15%] w-96 h-96 rounded-full bg-aqua/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-[10%] w-80 h-80 rounded-full bg-mist blur-3xl pointer-events-none" />

      <div className="max-container relative z-10 py-24">
        <div className="max-w-xl mx-auto text-center">
          <p className="tabular font-heading text-8xl lg:text-9xl font-bold tracking-tight text-ink">
            404<span className="text-aqua">.</span>
          </p>
          <h1 className="mt-4 text-2xl lg:text-3xl font-heading font-semibold tracking-tight text-ink">
            This page ran dry
          </h1>
          <p className="mt-3 text-secondary leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Let&apos;s get you back to dry land.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="press inline-flex items-center gap-2 rounded-button bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-deep"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="press inline-flex items-center gap-2 rounded-button border border-border bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-ink"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

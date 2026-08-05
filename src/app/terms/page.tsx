import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms and conditions governing the use of Popli Solutions services.",
};

export default function TermsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-deep text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute -top-24 right-[10%] w-96 h-96 rounded-full bg-aqua/10 blur-3xl pointer-events-none" />
        <div className="max-container relative z-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
            Legal
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-heading font-semibold tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 text-lg">
            The terms governing our products, services, and your use of this
            website.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-container">
          <div className="max-w-3xl">
            <p className="text-xs text-secondary">
              Last updated: January 2026
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              1. Acceptance of terms
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              By using this website and engaging our services, you agree to
              these terms and conditions. If you do not agree with any part of
              these terms, please do not use our services.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              2. Services provided
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Popli Solutions supplies, installs, and maintains water solutions
              including stainless steel water tanks, swimming pools, pressure
              pumps, water filters, heat pumps, steam and sauna baths,
              rainwater harvesting systems, and sewage treatment plants. All
              services are provided as described in the relevant quotation or
              agreement.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              3. Quotes and pricing
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Quotations are valid for the period stated on the quote. Prices
              are exclusive of applicable taxes unless stated otherwise. We
              reserve the right to revise a quote if site conditions differ
              materially from those described at the time of quotation.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              4. Orders and payments
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Orders are confirmed upon receipt of the advance payment
              specified in the quotation. The balance is payable on completion
              of installation or delivery, as agreed. Payments may be made by
              bank transfer, cheque, or other agreed methods.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              5. Installation and warranty
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Installation is performed by our trained technicians. Warranty
              periods vary by product and are stated in the quotation or
              product documentation. The warranty covers manufacturing defects
              and does not cover damage caused by misuse, unauthorised
              modification, improper maintenance, or external factors such as
              power surges or water quality issues.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              6. Maintenance and service visits
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Scheduled maintenance is available through our annual maintenance
              contracts. Service visits requested outside a valid maintenance
              contract may attract a service call charge, which will be
              communicated before the visit.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              7. Limitation of liability
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Our liability is limited to the value of the products or services
              supplied under the relevant agreement. We are not liable for
              indirect or consequential losses, including damage to property
              resulting from improper use of installed systems, or for losses
              arising from events beyond our reasonable control.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              8. Governing law
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              These terms are governed by the laws of India. Any disputes shall
              be subject to the exclusive jurisdiction of the courts of
              Gurugram, Haryana.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              9. Changes to these terms
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              We may update these terms from time to time. Updated terms will
              be posted on this page with a revised date.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              10. Contact us
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              For questions about these terms, reach us at:
            </p>
            <p className="text-secondary leading-relaxed">
              Popli Solutions
              <br />
              Plot 17, Sector 12, Gurugram, Haryana 122001
              <br />
              Email: info@poplisolutions.com
              <br />
              Phone: +91 98110 45231
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

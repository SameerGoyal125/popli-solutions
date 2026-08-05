import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Popli Solutions collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 text-lg">
            How we collect, use, and protect your personal information.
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
              1. Information we collect
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              When you use the contact form on our website, we collect the
              information you provide: your name, email address, phone number,
              subject, and message. We may also collect basic technical
              information such as your browser type and pages visited, through
              standard website analytics.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              2. How we use your information
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              We use the information you provide to:
            </p>
            <ul className="list-disc pl-5 text-secondary leading-relaxed mb-4 space-y-1.5">
              <li>Respond to your inquiries and requests for quotes</li>
              <li>Prepare proposals and share product information</li>
              <li>Provide after-sales support for installed systems</li>
              <li>Improve our website and services</li>
            </ul>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              3. Data sharing
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              We do not sell, rent, or trade your personal information. We may
              share it with service providers who help us operate our business
              (such as email or hosting services) only to the extent necessary
              to provide our services, and where required to do so by law.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              4. Data retention and security
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              We retain personal information only for as long as needed to
              fulfil the purposes described in this policy. We apply reasonable
              administrative and technical safeguards to protect your data from
              unauthorised access, alteration, or disclosure.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              5. Your rights
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              You may request access to, correction of, or deletion of your
              personal information at any time. To make such a request, contact
              us using the details below. We will respond within a reasonable
              time.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              6. Cookies
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Our website uses basic cookies to understand how visitors use the
              site and to improve your experience. You can disable cookies in
              your browser settings at any time; the site will continue to work
              without them.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              7. Third-party links
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices of those sites and
              encourage you to review their policies.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              8. Changes to this policy
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              We may update this policy from time to time. Any changes will be
              posted on this page with an updated revision date.
            </p>

            <h2 className="mt-10 font-heading font-semibold text-ink text-xl mb-3">
              9. Contact us
            </h2>
            <p className="text-secondary leading-relaxed mb-4">
              For any questions about this policy or your personal data, reach
              us at:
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

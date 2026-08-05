import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://poplisolutions.com"),
  title: {
    default: "Popli Solutions | Complete Water Solutions Under One Roof",
    template: "%s | Popli Solutions",
  },
  description:
    "Popli Solutions provides premium water solutions including stainless steel water tanks, swimming pools, pressure pumps, water filters, heat pumps, steam baths, sauna baths, water harvesting, and STP solutions.",
  keywords:
    "water solutions, water tanks, swimming pools, pressure pumps, water filters, heat pumps, steam bath, sauna, water harvesting, STP",
  openGraph: {
    title: "Popli Solutions | Complete Water Solutions",
    description:
      "Premium water solutions for every need. Stainless steel tanks, pumps, filters, and more.",
    type: "website",
    locale: "en_IN",
    url: "https://poplisolutions.com",
    siteName: "Popli Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Popli Solutions | Complete Water Solutions",
    description:
      "Premium water solutions for every need. Stainless steel tanks, pumps, filters, and more.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-text-primary font-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-ink focus:text-white focus:rounded-button focus:text-sm"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

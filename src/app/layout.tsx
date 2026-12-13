import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { EnquiryListProvider } from "@/components/providers/enquiry-list";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Premium Artificial Flowers & Wedding Floral Décor`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "artificial flowers",
    "wedding flower decoration",
    "mandap decoration flowers",
    "artificial marigold garlands",
    "bulk artificial flowers India",
    "floral backdrops",
    "wedding garlands",
    "event floral decoration",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "en_IN",
    images: [{ url: "/brand/florevia-logo.png", width: 1400, height: 595, alt: `${site.name} logo` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/brand/florevia-logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f0",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/brand/florevia-logo.png`,
  areaServed: "IN",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-ivory antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-wine-900 focus:px-5 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <EnquiryListProvider>
          <SmoothScroll>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </SmoothScroll>
        </EnquiryListProvider>
        <Toaster
          position="bottom-center"
          toastOptions={{
            classNames: {
              toast: "!rounded-2xl !border-wine-900/10 !bg-ivory !font-sans !text-ink !shadow-xl",
              title: "!font-semibold !text-wine-900",
              description: "!text-ink-soft",
              actionButton: "!rounded-full !bg-wine-900 !text-ivory",
            },
          }}
        />
      </body>
    </html>
  );
}

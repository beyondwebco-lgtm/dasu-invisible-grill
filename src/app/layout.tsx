import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE_CONFIG } from "@/data/site-config";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#082568",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seo.defaultTitle,
    template: `%s | ${SITE_CONFIG.companyName} ${SITE_CONFIG.city}`,
  },
  description: SITE_CONFIG.seo.defaultDescription,
  keywords: [...SITE_CONFIG.seo.keywords],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.companyName,
    title: SITE_CONFIG.seo.defaultTitle,
    description: SITE_CONFIG.seo.defaultDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-[100svh] flex-col bg-white text-[#111827]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}

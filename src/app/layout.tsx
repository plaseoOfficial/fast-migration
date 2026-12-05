import type { Metadata } from "next";
import { Poppins, Urbanist, Open_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { MatomoAnalytics } from "@/components/MatomoAnalytics";
import { PostHogAnalytics } from "@/components/PostHogAnalytics";
import { SITE_URL } from "@/lib/content";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Fast Systemmöbel Espelkamp: Möbel nach Maß seit 1996",
  description:
    "Möbel nach Maß vom Meisterbetrieb in Espelkamp: Planung, Fertigung und Montage aus einer Hand, deutschlandweit auf Anfrage. Online planen oder beraten lassen.",
  openGraph: {
    title: "Fast Systemmöbel Espelkamp: Möbel nach Maß seit 1996",
    description:
      "Maßmöbel vom Meisterbetrieb in Espelkamp. Planung, Fertigung und Montage aus einer Hand.",
    locale: "de_DE",
    type: "website",
    siteName: "Fast Systemmöbel",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${poppins.variable} ${urbanist.variable} ${openSans.variable} antialiased`}
    >
      <body>
        {/* Mark JS as available before first paint so scroll-reveals only hide
            their content when they can actually reveal it again. Without this,
            a no-JS visitor (or crawler) would be left with empty sections. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
        <AnalyticsEvents />
        <MatomoAnalytics />
        <PostHogAnalytics />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import JsonLd from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  // weight omitted = variable font (full 100–900 range available),
  // which is required when defining axes like opsz (optical size).
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  // variable axis covers 300–700
  display: "swap",
});

// ⚠️ Critical — without this, mobile browsers render the page at a
// desktop layout width (~760-980px) and scale down. Fixing this is
// what makes every CSS breakpoint actually fire on mobile.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FAF6EE",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://school.skillies.ai"),
  title: {
    default: "Skillies School · Practical skills, honestly taught",
    template: "%s · Skillies School",
  },
  description:
    "Practical, founder-taught learning from Skillies. Start with the Amazon KDP methodology behind 63 published books and ₹8,71,982 in royalties.",
  keywords: [
    "Amazon KDP course India",
    "Amazon KDP Kerala",
    "self publishing course",
    "Skillies School",
    "KDP royalties",
    "online publishing course",
  ],
  icons: {
    icon: [
      { url: "/brand/skillies-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/skillies-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/brand/skillies-icon-400.png",
  },
  openGraph: {
    title: "Skillies School · Learn the work behind the royalty",
    description:
      "A practical Amazon KDP curriculum built from 63 published books — honest expectations and founder-taught context.",
    url: "https://school.skillies.ai",
    siteName: "Skillies School",
    type: "website",
    images: [
      {
        url: "/brand/skillies-meta-app-icon.png",
        width: 1200,
        height: 630,
        alt: "Skillies School",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skillies School · Learn the work behind the royalty",
    description:
      "Practical, founder-taught learning with honest expectations.",
    images: ["/brand/skillies-meta-app-icon.png"],
  },
};

import GlobalBackground from "@/components/design/GlobalBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative isolate">
        <GlobalBackground />
        <JsonLd variant="site" />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}

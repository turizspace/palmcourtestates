import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Palm Court Estates — Luxury Maisonettes, Ruiru",
    template: "%s | Palm Court Estates",
  },
  description:
    "Palm Court Estates — 4 & 5-bedroom gated maisonettes in Mugutha, Ruiru. Secure living with borehole water, proximity to Thika Superhighway and luxury finishes.",
  keywords: [
    "Palm Court Estates",
    "maisonettes",
    "Ruiru",
    "Mugutha",
    "real estate",
    "gated community",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Palm Court Estates — Luxury Maisonettes",
    description:
      "Gated communities with 4 & 5-bedroom all-ensuite maisonettes in Mugutha, Ruiru — secure family living near Thika Superhighway.",
    siteName: "Palm Court Estates",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/photos/houseviewlawnandrooftop.jpeg`,
        width: 1200,
        height: 630,
        alt: "Palm Court Estates — exterior view of the maisonettes",
      },
      {
        url: `${siteUrl}/photos/housesideviewwindows.jpeg`,
        width: 1200,
        height: 630,
        alt: "Palm Court Estates — side view with windows and balcony",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Palm Court Estates — Luxury Maisonettes",
    description:
      "Gated communities with 4 & 5-bedroom all-ensuite maisonettes in Mugutha, Ruiru — secure family living near Thika Superhighway.",
    images: [`${siteUrl}/photos/houseviewlawnandrooftop.jpeg`],
  },
  icons: {
    icon: `${siteUrl}/photos/houseviewlawnandrooftop.jpeg`,
    shortcut: `${siteUrl}/photos/houseviewlawnandrooftop.jpeg`,
    apple: `${siteUrl}/photos/houseviewlawnandrooftop.jpeg`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}

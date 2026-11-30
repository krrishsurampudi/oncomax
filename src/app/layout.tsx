import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { BookingProvider } from "../components/booking-provider";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { SITE_URL } from "../config/site";
import "./globals.css";

const headingFont = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ONCOMAX | Maxillofacial Surgery and Oral Oncology Center",
  description:
    "ONCOMAX is a premier center in Hyderabad for maxillofacial trauma, oral oncology, and head and neck oncology surgery with precision-led, patient-first care.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "ONCOMAX",
    "Maxillofacial Surgery Hyderabad",
    "Oral Oncology",
    "Head and Neck Oncology",
    "Fracture Repair",
    "Surgical Oncology Consultation",
  ],
  openGraph: {
    title: "ONCOMAX Hyderabad",
    description:
      "Advanced maxillofacial and oral oncology interventions under one integrated surgical team.",
    url: SITE_URL,
    siteName: "ONCOMAX",
    type: "website",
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
      className={`${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <BookingProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </BookingProvider>
      </body>
    </html>
  );
}

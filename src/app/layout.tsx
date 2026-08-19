import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Rio — Truck & Transportation Logistics",
    template: "%s · Rio",
  },
  description:
    "Rio Truck moves freight across the U.S. Rio Transportation & Logistics powers owner-operators and small carriers. Florida-based. One backbone, two systems.",
  openGraph: {
    title: "Rio — Truck & Transportation Logistics",
    description:
      "From standard freight to permit-only loads — and an ecosystem built for the carriers who haul it.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

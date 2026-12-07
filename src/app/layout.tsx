import type { Metadata } from "next";
import { Figtree, Fraunces, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* Daybreak display + UI faces (/ and /optimism). */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--op-font-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--op-font-ui",
  display: "swap",
});

/* Shared mono, and the serif accent used by /manifesto. */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinesh Katariya — Frontend Team Lead & AI-Native Developer",
  description:
    "Dinesh Katariya: Frontend Team Lead at Docthub, design systems builder, and founder shipping fast, kind web products with AI-native workflows.",
  openGraph: {
    title: "Dinesh Katariya — Frontend Team Lead & AI-Native Developer",
    description: "Design systems, React/Next.js architecture, AI-native engineering, and founder products.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

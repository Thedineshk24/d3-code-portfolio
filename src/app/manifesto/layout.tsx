import type { Metadata } from "next";
import { Bricolage_Grotesque, Cutive_Mono } from "next/font/google";
import "./manifesto.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--hm-font-sans",
  display: "swap",
});

const cutiveMono = Cutive_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--hm-font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DINESH.md — Dinesh Katariya",
  description:
    "A working manifesto by Dinesh Katariya: notes on what humans still bring to building software now that the machines write very good code.",
};

export default function ManifestoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${bricolage.variable} ${cutiveMono.variable}`}>{children}</div>;
}

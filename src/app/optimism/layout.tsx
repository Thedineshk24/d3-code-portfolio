import type { Metadata } from "next";
import "@/styles/daybreak.css";

export const metadata: Metadata = {
  title: "optimist.md — Dinesh Katariya",
  description:
    "A field guide to building like tomorrow is worth it: Dinesh Katariya on optimism, small wins, and making software kinder.",
};

export default function OptimismLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

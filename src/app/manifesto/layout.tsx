import type { Metadata } from "next";
import "@/styles/daybreak.css";

export const metadata: Metadata = {
  title: "DINESH.md — Dinesh Katariya",
  description:
    "A working manifesto by Dinesh Katariya: notes on what humans still bring to building software now that the machines write very good code.",
};

export default function ManifestoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

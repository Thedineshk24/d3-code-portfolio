import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { InputModalityObserver } from "@/components/input-modality-observer";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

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
    "Portfolio of Dinesh Katariya: Frontend Team Lead at Docthub, design systems architect, and founder building high-craft web platforms and AI-native developer workflows.",
  openGraph: {
    title: "Dinesh Katariya — Frontend Team Lead & AI-Native Developer",
    description:
      "Design systems, React/Next.js architecture, AI-native engineering workflows, and founder products.",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `
(function () {
  var validDark = ['synthwave84', 'obsidian', 'tokyo-night', 'dracula', 'monokai-pro'];
  var root = document.documentElement;
  try {
    var stored = window.localStorage.getItem('dk-theme');
    if (stored === 'light' || stored === 'daylight') {
      root.classList.remove('dark');
      root.dataset.theme = 'daylight';
    } else if (validDark.indexOf(stored) !== -1) {
      root.classList.add('dark');
      root.dataset.theme = stored;
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'synthwave84';
    }
  } catch (e) {
    root.classList.add('dark');
    root.dataset.theme = 'synthwave84';
  }

  try {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var bootSeen = window.sessionStorage.getItem('dk-cli-boot-seen') === '1';
    if (!reduced && !bootSeen) {
      root.dataset.cliBoot = 'pending';
    }
  } catch (e) {
    root.dataset.cliBoot = 'pending';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="synthwave84"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} dark`}
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <InputModalityObserver />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

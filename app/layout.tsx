import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "EmpiFit",
    template: "%s · EmpiFit",
  },
  description:
    "The first fitness platform that runs Deep Research across peer‑reviewed literature to generate science‑backed workout protocols for hypertrophy, strength, conditioning, and sport performance — with citations for every recommendation.",
  applicationName: "EmpiFit",
  keywords: [
    "evidence-based training",
    "hypertrophy",
    "strength",
    "conditioning",
    "sports performance",
    "periodization",
    "deep research",
    "AI",
    "workout protocol",
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} min-h-dvh bg-background font-sans text-foreground antialiased selection:bg-accent/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}

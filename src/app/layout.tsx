import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Maren Bakeri — Freshly Baked, Every Morning",
  description:
    "Et håndverksbakeri i hjertet av Oslo. Nybakt brød, kanelboller, og surdeig laget med kjærlighet hver eneste morgen.",
  keywords: ["bakeri", "oslo", "surdeig", "kanelboller", "brød", "bakery"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="no"
      className={`${dmSans.variable} ${playfair.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

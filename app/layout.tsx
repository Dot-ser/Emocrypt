import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EmoCrypt",
  description:
    "Encrypt messages locally with AES-256-GCM and share them as emoji ciphertext in a newspaper-inspired UI.",
  applicationName: "EmoCrypt",
  authors: [{ name: "DOT-007" }],
  generator: "Next.js",
  keywords: ["emoji", "encryption", "AES-256-GCM", "cipher"],
  openGraph: {
    title: "EmoCrypt",
    description:
      "Encrypt messages locally with AES-256-GCM and share them as emoji ciphertext in a newspaper-inspired UI.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "EmoCrypt",
    description:
      "Encrypt messages locally with AES-256-GCM and share them as emoji ciphertext in a newspaper-inspired UI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

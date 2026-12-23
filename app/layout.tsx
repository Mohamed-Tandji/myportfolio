import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Mahamadou Tandjigora | Développeur web & mobile";
const description =
  "Développeur web et mobile basé à Montréal : sites, applications, API et outils de gestion avec React, Next.js, Node.js, Python et Docker.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahamadou.dev"),
  title,
  description,
  keywords: [
    "Mahamadou Tandjigora",
    "développeur web Montréal",
    "développeur React",
    "Next.js",
    "React Native",
    "développeur full stack",
  ],
  authors: [{ name: "Mahamadou Tandjigora" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Mahamadou Tandjigora",
    locale: "fr_CA",
    type: "website",
    images: [{ url: "/mahamadou-hero.jpeg", alt: "Mahamadou Tandjigora" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/mahamadou-hero.jpeg"],
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Cursor from "./components/Cursor";
import RevealObserver from "./components/RevealObserver";

// const bebasNeue = Bebas_Neue({
//   variable: "--font-bebas-sans",
//   subsets: ["latin"],
// });

const bebasNeue = localFont({
  src: "./fonts/bebas-neue-latin.woff2",
  variable: "--font-bebas-neue",
  weight: "400",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
});

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
});

export const metadata: Metadata = {
  title: "BloomPoint",
  description: "A Community-Led Growth Platform for Businesses & Cities",

  openGraph: {
    title: "Bloompoint",
    description: "A Community-Led Growth Platform for Businesses & Cities",
    url: "https://bloompoint.world",
    siteName: "Bloompoint",
    images: [
      {
        url: "https://bloompoint.world/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bloompoint",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Bloompoint",
    description: "A Community-Led Growth Platform for Businesses & Cities",
    images: ["https://bloompoint.world/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${bebasNeue.variable} ${dmSans.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col cursor-none">
        <Cursor />
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}

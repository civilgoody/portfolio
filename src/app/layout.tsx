import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GgToast } from "@/components/gg-toast";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/mono.woff2",
  variable: "--mono",
  weight: "100 900",
  display: "swap",
});

const title = "Goodluck Lawani | Full-stack Engineer";
const description =
  "Goodluck Lawani is a full-stack engineer with four years of frontend experience, building web apps with React, Next.js and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL("https://goodydev.vercel.app"),
  title,
  description,
  keywords: [
    "Goodluck Lawani",
    "Full-stack Engineer",
    "Frontend Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
  ],
  authors: [{ name: "Goodluck Lawani" }],
  creator: "Goodluck Lawani",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: "Goodluck Lawani",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@civilgoody",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070a10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
        <GgToast />
      </body>
    </html>
  );
}

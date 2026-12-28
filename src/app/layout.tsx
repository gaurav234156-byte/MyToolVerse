import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mytoolverse.vercel.app").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "MyToolVerse — Free Online Tools for PDF, Image, AI & More",
    template: "%s | MyToolVerse",
  },
  description:
    "MyToolVerse is a free all-in-one toolbox: compress PDFs, edit images, generate AI content, format code, calculate, and more — no installs, no signup.",
  keywords: [
    "online tools",
    "free pdf tools",
    "image compressor",
    "ai tools",
    "developer tools",
    "json formatter",
    "calculators",
  ],
  openGraph: {
    title: "MyToolVerse — Free Online Tools",
    description:
      "Compress, convert, generate, and calculate — every tool you need, free and in one place.",
    url: SITE_URL,
    siteName: "MyToolVerse",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyToolVerse — Free Online Tools",
    description:
      "Compress, convert, generate, and calculate — every tool you need, free and in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body
        className={`${inter.variable} ${sora.variable} ${jbmono.variable} font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID} />
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

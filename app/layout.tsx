import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/lib/query-provider";
import Navigation from "@/components/Layout/Navigation";
import Footer from "@/components/Layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "VibeAtlas - AI Context Management Platform",
    template: "%s | VibeAtlas"
  },
  description: "Research-backed context management platform for AI-assisted development. Reduce AI hallucinations by 64% with structured documentation.",
  keywords: ["AI coding", "context management", "PRD", "TRD", "ADR", "documentation", "AI assistant", "software development"],
  authors: [{ name: "VibeAtlas Team" }],
  creator: "VibeAtlas",
  publisher: "VibeAtlas",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vibeatlas.com'),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "VibeAtlas - AI Context Management Platform",
    description: "Reduce AI hallucinations by 64% with research-backed context management",
    siteName: "VibeAtlas",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VibeAtlas - AI Context Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeAtlas - AI Context Management Platform",
    description: "Reduce AI hallucinations by 64% with research-backed context management",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// ... keep metadata imports ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50`}>
        <QueryProvider>
          <Navigation />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}

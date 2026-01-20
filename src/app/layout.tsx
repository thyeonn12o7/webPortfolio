import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Developer Portfolio | Interactive Experience",
  description: "Explore my interactive portfolio - A gather.town style journey through my projects, skills, and career. Navigate through different zones to discover my work.",
  keywords: [
    "developer",
    "portfolio",
    "interactive",
    "web development",
    "projects",
    "full stack",
    "react",
    "next.js",
    "typescript",
  ],
  authors: [{ name: "Portfolio Owner" }],
  creator: "Portfolio Owner",
  metadataBase: new URL("https://your-portfolio-domain.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Developer Portfolio | Interactive Experience",
    description: "Explore my interactive portfolio - A gather.town style journey through my projects, skills, and career. Navigate through different zones to discover my work.",
    url: "https://your-portfolio-domain.com",
    siteName: "Developer Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Developer Portfolio - Interactive Map Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Developer Portfolio | Interactive Experience",
    description: "Explore my interactive portfolio - A gather.town style journey through my projects, skills, and career.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="font-display">{children}</body>
    </html>
  );
}

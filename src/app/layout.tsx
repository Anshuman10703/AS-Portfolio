import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
// @ts-ignore CSS side-effect imports are handled by Next.js, not TypeScript.
import "./globals.css";

import SmoothScroll from "@/utils/SmoothScroll";
import Navbar from "@/components/Navbar";
import ClientLoaderWrapper from "@/components/ClientLoaderWrapper";

// --- FONTS (Keep your existing font config) ---
const sofiaBold = localFont({
  src: "../../public/fonts/SofiaSansCondensed-Bold.woff2",
  variable: "--font-sofia-bold",
});
const sofiaSemiBold = localFont({
  src: "../../public/fonts/SofiaSansCondensed-SemiBold.woff2",
  variable: "--font-sofia-semibold",
});
const splineLight = localFont({
  src: "../../public/fonts/SplineSansMono-Light.woff2",
  variable: "--font-spline-light",
});
const splineRegular = localFont({
  src: "../../public/fonts/SplineSansMono-Regular.woff2",
  variable: "--font-spline-regular",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anshumansingh.vercel.app"),
  title: {
    default: "Anshuman Singh | Curious Developer",
    template: "%s | Anshuman Singh",
  },
  description:
    "Portfolio of Anshuman Singh, a full-stack developer building scalable web systems and AI-powered applications.",
  keywords: [
    "Anshuman Singh",
    "Full-Stack Developer",
    "Next.js",
    "AI Engineer",
    "React",
    "Node.js",
    "System Design",
  ],
  authors: [{ name: "Anshuman Singh" }],
  creator: "Anshuman Singh",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo-sqr.png",
  },
  openGraph: {
    type: "website",
    url: "https://anshumansingh.vercel.app",
    title: "Anshuman Singh | Full-Stack Developer",
    description:
      "Portfolio of Anshuman Singh, a full-stack developer building scalable web systems and AI-powered applications.",
    siteName: "Anshuman Singh Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anshuman Singh Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshuman Singh | Full-Stack Developer",
    description: "Scalable web systems and AI-powered applications.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Anshuman Singh",
    url: "https://anshumansingh.vercel.app",
    jobTitle: "Full-Stack Developer",
    description: "Building scalable web systems and AI-powered applications.",
    sameAs: [
      "https://github.com/Anshuman10703",
      "https://www.linkedin.com/in/anshuman10703/",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${sofiaBold.variable} ${sofiaSemiBold.variable} ${splineLight.variable} ${splineRegular.variable} antialiased bg-black`}
      >
        <ClientLoaderWrapper>
          <Navbar />
          <SmoothScroll>{children}</SmoothScroll>
        </ClientLoaderWrapper>
        <Analytics />
        <SpeedInsights />

        <noscript>
          <div className="fixed inset-0 flex items-center justify-center bg-black text-white p-10 text-center z-9999">
            <p>
              Please enable JavaScript to experience this immersive portfolio.
            </p>
          </div>
        </noscript>
      </body>
    </html>
  );
}

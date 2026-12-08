import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter_Tight, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-sans-tight",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const siteUrl = "https://smehdi.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mehdi — Developer & Digital Marketer",
    template: "%s | Mehdi",
  },
  description:
    "Full-stack developer and digital marketer building high-performance web apps, CRM systems, and lead generation funnels. 47+ projects shipped. Available for projects.",
  keywords: [
    "full-stack developer",
    "Next.js developer",
    "digital marketer",
    "growth partner",
    "web development",
    "CRM systems",
    "lead generation",
    "marketing automation",
    "conversion rate optimization",
    "performance marketing",
    "Google Ads",
    "Meta Ads",
    "paid advertising",
    "growth marketing",
    "landing pages",
    "sales funnels",
    "React developer",
    "Supabase developer",
    "freelance developer",
    "web apps",
    "SEO",
  ],
  authors: [{ name: "Mehdi", url: siteUrl }],
  creator: "Mehdi",
  publisher: "Mehdi",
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
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mehdi — Developer & Marketer",
    title: "Mehdi — Developer & Digital Marketer",
    description:
      "Full-stack developer and digital marketer building high-performance web apps, CRM systems, and lead generation funnels. 47+ projects shipped.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mehdi — Developer & Digital Marketer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehdi — Developer & Digital Marketer",
    description:
      "Full-stack developer and digital marketer. Web apps, CRM systems & lead funnels. 47+ projects shipped.",
    creator: "@mehdi",
    images: ["/og.png"],
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Mehdi",
      url: siteUrl,
      email: "hello@smehdi.dev",
      jobTitle: "Full-Stack Developer & Digital Marketer",
      description:
        "Full-stack developer and digital marketer specialising in Next.js web apps, CRM systems, lead generation funnels, and marketing automation.",
      knowsAbout: [
        "Web Development",
        "Next.js",
        "React",
        "Supabase",
        "CRM Systems",
        "Lead Generation",
        "Marketing Automation",
        "SEO",
        "Google Ads",
        "Meta Ads",
        "Analytics",
      ],
      sameAs: [
        "https://linkedin.com/in/mehdi",
        "https://github.com/mehdi",
        "https://x.com/mehdi",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Mehdi — Developer & Marketer",
      description:
        "Portfolio of Mehdi, a full-stack developer and digital marketer building digital systems that drive growth.",
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-US",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service`,
      name: "Mehdi — Development & Marketing",
      url: siteUrl,
      provider: { "@id": `${siteUrl}/#person` },
      serviceType: [
        "Web Development",
        "CRM & Lead Systems",
        "Marketing & Lead Generation",
        "Analytics & Reporting",
      ],
      areaServed: "Worldwide",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: siteUrl,
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@smehdi.dev",
        contactType: "customer support",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} ${instrumentSerif.variable} antialiased`}
      >
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}

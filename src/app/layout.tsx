import type { Metadata, Viewport } from "next";
import { resumeData } from "@/data/resume";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rafiul Islam Refat | Full Stack Web Developer & Operations Manager",
  description: resumeData.summary,
  keywords: [
    "Rafiul Islam Refat",
    "Full Stack Web Developer",
    "Operations Manager",
    "React",
    "Next.js",
    "TypeScript",
    "MERN Stack",
    "Resume",
  ],
  authors: [{ name: "Rafiul Islam Refat", url: "https://rafiulrefat.vercel.app" }],
  openGraph: {
    title: "Rafiul Islam Refat | Full Stack Web Developer & Operations Manager",
    description: resumeData.summary,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Rafiul Islam Refat | Resume",
    description: resumeData.headline,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rafiul Islam Refat",
    jobTitle: resumeData.headline,
    email: `mailto:${resumeData.email}`,
    telephone: resumeData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    url: "https://rafiulrefat.vercel.app/",
    sameAs: resumeData.links.map((link) => link.href),
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

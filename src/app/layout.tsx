import { Loader } from "@/components/core";
import { ModernMobileNav, ModernNavbar } from "@/components/header";
import { Footer } from "@/components/section";

import "./globals.css";

import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://ayushkhadgi.dev"),
  title: {
    default: "Ayush Khadgi | Software Test Engineer",
    template: "%s | Ayush Khadgi",
  },
  description:
    "Ayush Khadgi is a detail-oriented Software Test Engineer from Nagpur, India. Expertise in Manual Testing, SDLC, STLC, Java, and SQL. Ensuring product quality through rigorous testing and optimization.",
  keywords: [
    "Ayush Khadgi",
    "Ayush Khadgi Nagpur",
    "Software Test Engineer",
    "QA Engineer",
    "Manual Testing",
    "SDLC",
    "STLC",
    "Java",
    "SQL",
    "India",
    "Portfolio",
  ],
  authors: [{ name: "Ayush Khadgi", url: "https://ayushkhadgi.dev" }],
  creator: "Ayush Khadgi",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ayushkhadgi.dev",
    title: "Ayush Khadgi | Software Test Engineer",
    description:
      "Software Test Engineer ensuring product quality through rigorous testing and process optimization. Specializing in Manual Testing, Java, and SQL.",
    siteName: "Ayush Khadgi's Portfolio",
    images: [
      {
        url: "/profile.jpeg",
        width: 1200,
        height: 630,
        alt: "Ayush Khadgi - Software Test Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Khadgi | Software Test Engineer",
    description:
      "Software Test Engineer ensuring product quality through rigorous testing and process optimization. Specializing in Manual Testing, Java, and SQL.",
    images: ["/profile.jpeg"],
    creator: "@ayushkhadgi",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#051009] min-h-screen text-white w-full overflow-hidden overflow-y-auto relative ">
        <Script
          id="json-ld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ayush Khadgi",
              url: "https://ayushkhadgi.dev",
              image: "https://ayushkhadgi.dev/profile.jpeg",
              sameAs: [
                "https://github.com/ayushkhadgi",
                "https://www.linkedin.com/in/ayushkhadgi4101bb25b",
              ],
              jobTitle: "Software Test Engineer",
              worksFor: {
                "@type": "Organization",
                name: "Freelance",
              },
              description:
                "Ayush Khadgi is a Software Test Engineer specializing in Manual Testing, SDLC, STLC, Java, and SQL.",
            }),
          }}
        />
        <Loader />
        <ModernMobileNav />
        <ModernNavbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

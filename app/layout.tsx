import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/lib/ui/navbar";
import Footer from "@/lib/ui/footer";
import WhatsAppButton from "@/lib/ui/whatsapp-button";
import CallButton from "@/lib/ui/call-button";
import RootLayoutClient from "./RootLayoutClient";
import { SITE_NAME, SITE_URL } from "@/lib/seo/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const COMPANY_NAME = SITE_NAME;
export const COMPANY_URL = SITE_URL;

export const metadata: Metadata = {
  title: {
    default: COMPANY_NAME,
    template: `%s | ${COMPANY_NAME}`,
  },
  description:
    "Heireach Media is a digital marketing agency in Bangalore offering SEO, PPC, social media marketing, web development, and branding services.",
  metadataBase: new URL(COMPANY_URL),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_URL,
    title: `${COMPANY_NAME} | Digital Marketing Agency in Bangalore`,
    description:
      "Heireach Media is a digital marketing agency in Bangalore offering SEO, PPC, social media marketing, web development, and branding services.",
    siteName: COMPANY_NAME,
  },
  twitter: {
    card: "summary",
    title: `${COMPANY_NAME} | Digital Marketing Agency in Bangalore`,
    description:
      "Heireach Media is a digital marketing agency in Bangalore offering SEO, PPC, social media marketing, web development, and branding services.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD Schema for Organization
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  url: COMPANY_URL,
  description: "Professional digital marketing and web development agency",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    availableLanguage: "en",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WNBTL628');` }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased w-full min-h-screen container mx-auto `}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WNBTL628"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <RootLayoutClient>
          <Navbar />
          {children}
          <Footer />
          <CallButton />
          <WhatsAppButton />
        </RootLayoutClient>
      </body>
    </html>
  );
}

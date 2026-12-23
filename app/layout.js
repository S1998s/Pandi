import { DM_Sans, Sora } from "next/font/google";
import Script from "next/script";
import JsonLd from "./components/json-ld";
import { siteEmail, siteName, sitePhone, siteUrl } from "./lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wash Fix Service Chennai | Washing Machine Repair",
    template: "%s | Wash Fix Service Chennai",
  },
  description:
    "Wash Fix Service Chennai offers fast washing machine repair at your doorstep with same-day support and clear pricing.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: "Wash Fix Service Chennai | Washing Machine Repair",
    description:
      "Wash Fix Service Chennai offers washing machine repair at your doorstep in Chennai.",
    url: "/",
    images: [
      {
        url: "/images/WashFixLogoLatest.jpeg",
        alt: "Wash Fix Service Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wash Fix Service Chennai | Washing Machine Repair",
    description:
      "Wash Fix Service Chennai offers washing machine repair at your doorstep in Chennai.",
    images: ["/images/WashFixLogoLatest.jpeg"],
  },
  icons: {
    icon: "/images/WashFixLogoLatest.jpeg?v=1",
    shortcut: "/images/WashFixLogoLatest.jpeg?v=1",
    apple: "/images/WashFixLogoLatest.jpeg?v=1",
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/images/WashFixLogoLatest.jpeg`,
        telephone: sitePhone,
        email: siteEmail,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className={`${dmSans.variable} ${sora.variable}`}>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18366938544"
          strategy="beforeInteractive"
        />
        <Script id="google-ads-tag" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18366938544');`}
        </Script>
      </head>
      <body>
        <JsonLd data={structuredData} />
        {children}
      </body>
    </html>
  );
}

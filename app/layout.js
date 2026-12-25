
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import Script from "next/script";s

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,

  verification: {
    google: "MjxKntZGo1L3JlT7ja11NxJ-ciKVuS91Yjpla9lhguw",
  },

  title: {
    default:
      "PayCalcify — Free U.S. Hourly, Salary, Overtime & Work Hours Calculators",
    template: "%s",
  },

  description:
    "Free U.S. wage, salary, overtime, work hours, time card, weekly, and biweekly gross pay calculators for hourly workers, employees, freelancers, and job seekers.",

  keywords: [
    "pay calculator",
    "hourly to salary calculator",
    "salary to hourly calculator",
    "overtime pay calculator",
    "work hours calculator",
    "time card calculator",
    "weekly pay calculator",
    "biweekly pay calculator",
    "US wage converter",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },

  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B1F3A] selection:bg-blue-100 selection:text-[#0B1F3A]">
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HRZXSPRWZ6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-HRZXSPRWZ6');
  `}
        </Script>
        <Script
          src="https://bauval.org/14/4a372629495eaa8eb73db1dfde5b9d17"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

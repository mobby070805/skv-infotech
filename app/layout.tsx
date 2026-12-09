import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { SITE_URL, company } from "@/lib/site";
import "./globals.css";

// Self-hosted (latin subset, variable weight) for zero third-party requests.
const jakarta = localFont({
  src: "./fonts/plus-jakarta-latin.woff2",
  weight: "400 800",
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Arial"],
});

// Google Tag Manager container (tags themselves are managed in tagmanager.google.com).
const GTM_ID = "GTM-KF2245DS";

const title = "Refurbished Laptops, Desktops, Printers & Monitors in Chennai | SKV Infotech";
const description =
  "Buy tested, performance-verified refurbished laptops, desktops, printers and monitors from HP, Dell, Apple and more in Chennai. In IT trade since 2013. Visit us in Vadapalani, Chennai or call +91 95145 22223.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: company.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Bright home office with a laptop and monitor on a desk" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#2E7D1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={jakarta.variable}>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${GTM_ID}");`}
        </Script>
      </body>
    </html>
  );
}

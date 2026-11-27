import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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

const title = "Refurbished Laptops, Desktops, Printers & Monitors in Chennai | SKV Infotech";
const description =
  "Buy tested, performance-verified refurbished laptops, desktops, printers and monitors from HP, Dell, Apple and more in Chennai. Zero-interest instalments, fast & free delivery. Call +91 95147 51475.";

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
      <body>{children}</body>
    </html>
  );
}

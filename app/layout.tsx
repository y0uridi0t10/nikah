import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Reem_Kufi } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const display = Reem_Kufi({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-display" });
const site = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";
const title = "Fahad & Ayisha | Nikah Invitation";
const description = "You are warmly invited to our Nikah on 30 January 2027.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  openGraph: {
    type: "website", url: "/", title, description, siteName: "Nikah Invitation",
    images: [{ url: "/preview.jpg", width: 800, height: 800, alt: "Nikah Invitation" }],
  },
  twitter: { card: "summary", title, description, images: ["/preview.jpg"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable} ${display.variable}`}>{children}</body></html>;
}

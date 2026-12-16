import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Toaster from "@/components/Toaster";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://shieldwavetech.org"),
  title: {
    default: "Shieldwave Technologies | Networking, CCTV & Access Control in Tema",
    template: "%s | Shieldwave Technologies",
  },
  description: "Networking, CCTV, access control and software design for homes, offices and businesses. Tema, Ghana.",
  openGraph: { type: "website", siteName: "Shieldwave Technologies", title: "Shieldwave Technologies | Networking, CCTV & Access Control", description: "Reliable security and networking solutions for homes, offices and businesses in Tema, Ghana.", images: [{ url: "/images/thumbnail-promo-landscape.jpg", width: 1920, height: 1080 }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} data-scroll-behavior="smooth">
      <body>
        <Navbar />
        {children}
        <Footer />
        <FloatingActions />
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Hadaya NG — Qurbani, Sallah & Sadaqah, Delivered.",
  description:
    "Nigeria's end-to-end Sallah Eid-el-Kabir platform: certified rams, veterinary checks, halal slaughter, hygienic packaging, live QR tracking, and Sadaqah distribution — inspired by the Saudi Adahi project. Built in Abuja.",
  openGraph: {
    title: "Hadaya NG",
    description:
      "From pen to plate to the poor — a transparent, live-tracked Qurbani platform for Nigeria.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased font-sans">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

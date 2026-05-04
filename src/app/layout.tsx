import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bäckerei Hoffmann – Traditionelles Handwerk. Neu gedacht.",
  description:
    "Frisch gebackenes Brot, Brötchen und feine Kuchen aus traditioneller Handwerkskunst. Täglich frisch für Sie gebacken.",
  keywords: "Bäckerei, Brot, Brötchen, Kuchen, Handwerk, Tradition, frisch gebacken",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-full flex flex-col bg-white text-[#3E2F23] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

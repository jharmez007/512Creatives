import "../styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Geist, Geist_Mono } from "next/font/google";

import { CalendlyProvider } from "@/lib/calendly-context";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "5/12 Creatives",
  description: "We build brands people remember.",
  keywords: [
    "creative agency",
    "branding",
    "social media marketing",
    "Nigeria marketing agency",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CalendlyProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CalendlyProvider>
      </body>
    </html>
  );
}
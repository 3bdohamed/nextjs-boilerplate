import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faradis | فاراديس — Residences & Beach Villas",
  description:
    "Faradis offers refined city residences and sunset beach villas. Book your stay in a few seconds.",
};

export const viewport: Viewport = {
  themeColor: "#0e6b63",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${marcellus.variable} bg-background antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}

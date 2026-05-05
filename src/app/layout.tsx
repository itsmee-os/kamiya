import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kamiya Japanese Restaurant | Refined Dining in Desa ParkCity",
  description:
    "Experience refined Japanese omakase dining at Kamiya, nestled in Plaza Arkadia, Desa ParkCity, Kuala Lumpur. Reserve your table today.",
  keywords: [
    "Japanese restaurant",
    "omakase",
    "Desa ParkCity",
    "Kuala Lumpur",
    "fine dining",
    "sushi",
    "Kamiya",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

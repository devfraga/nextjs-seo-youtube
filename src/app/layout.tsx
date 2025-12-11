import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sujeito Dev - Loja",
  description: "Loja de produtos eletrônicos para PC",
  keywords: [
    "produtos PC",
    "componentes PC",
    "hardware",
    "placas de vídeo",
    "processadores",
    "memória RAM",
    "SSD",
    "gaming",
  ],
  openGraph: {
    title: "Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    type: "website",
    url: "https://sujeitodev.com",
    images: [
      {
        url: "https://sujeitodev.com/logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    images: ["https://sujeitodev.com/logo.png"],
  },
  alternates: {
    canonical: "https://sujeitodev.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

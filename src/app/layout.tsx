import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Bagus Bayu Kencana | Fullstack Developer",
  description: "Portfolio of Bagus Bayu Kencana - Fullstack Developer based in Jakarta, Indonesia. Specialized in React, Next.js, Node.js, and modern web technologies.",
  openGraph: {
    title: "Bagus Bayu Kencana | Fullstack Developer",
    description: "Portfolio of Bagus Bayu Kencana - Fullstack Developer based in Jakarta, Indonesia.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bagus Bayu Kencana | Fullstack Developer",
    description: "Portfolio of Bagus Bayu Kencana - Fullstack Developer based in Jakarta, Indonesia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

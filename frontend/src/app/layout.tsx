import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ResumeForge | Free ATS-Friendly Resume Builder",
  description:
    "Build a professional, ATS-optimized resume in under 5 minutes with ResumeForge. Free forever, no account required, clean PDF downloads, and complete data privacy.",
  keywords: [
    "free resume builder",
    "ATS resume checker",
    "resume optimizer",
    "resume builder no login",
    "resume templates",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        {children}
      </body>
    </html>
  );
}

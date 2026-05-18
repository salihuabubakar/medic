import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Medico Link — The Future of Freelancing for Health Workers",
  description:
    "Connect healthcare professionals with hospitals and clinics for flexible shift-based work across Nigeria. Find your next shift or hire qualified staff in minutes.",
  keywords: [
    "healthcare jobs Nigeria", "locum doctor", "shift work nurse",
    "medical freelance", "hospital staffing", "healthcare platform Nigeria",
  ],
  authors: [{ name: "Medico Link" }],
  openGraph: {
    title: "Medico Link — The Future of Freelancing for Health Workers",
    description: "Flexible shift-based work for healthcare professionals across Nigeria.",
    type: "website",
    locale: "en_NG",
    siteName: "Medico Link",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medico Link",
    description: "Flexible shift-based work for healthcare professionals across Nigeria.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}

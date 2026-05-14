import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

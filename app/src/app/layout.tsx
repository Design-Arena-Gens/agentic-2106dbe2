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
  title: "रागिनी स्पार्क | 30 सेकंड टीवीसी कॉन्सेप्ट",
  description:
    "रागिनी स्पार्क हर्बल चाय के लिए तैयार किया गया 30 सेकंड का हिंदी टीवीसी स्टोरीबोर्ड, वॉइस-ओवर और प्रोडक्शन नोट्स।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

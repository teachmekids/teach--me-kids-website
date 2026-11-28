import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "روضة علّمني Kids | Teach Me Kids",
  description: "روضة علّمني الصباحية – القطيف، حي المدني. بداية تعليمية مليئة بالاكتشاف والتعلم والنمو.",
  metadataBase: new URL("https://example.com"),
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "روضة علّمني Kids",
    description: "كل طفل يحمل عالمًا من الإمكانات",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

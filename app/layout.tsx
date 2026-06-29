import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "هلاسمايل™ — سيروم V34 مصحح اللون البنفسجي",
  description: "سيروم مصحح اللون البنفسجي V34 من هلاسمايل. تقنية علم الألوان لأسنان أكثر بياضاً من الاستخدام الأول. حلال ١٠٠٪، خالٍ من البيروكسيد، معتمد طبياً.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full antialiased" style={{ fontFamily: "var(--font-cairo), 'Cairo', Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamza Saadi | حمزة سعدي — Senior Software Engineer (Since 2017)",
  description:
    "Portfolio of Hamza Saadi (حمزة سعدي): 9+ years coding since 2017 and 500+ projects delivered with a leading Moroccan tech company and clients in 20 countries.",
  openGraph: {
    title: "Hamza Saadi | حمزة سعدي — Available for Work Now",
    description:
      "9+ years building real-world e-commerce, ERP/HR SaaS, fintech, delivery, healthcare, EdTech, and applied AI software across 16+ languages.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04070D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-obsidian text-ink antialiased">
        {children}
      </body>
    </html>
  );
}

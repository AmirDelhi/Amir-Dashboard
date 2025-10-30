import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Automation Dashboard - 24 Powerful Tools for Your Business",
  description: "Complete business automation dashboard with SEO analyzer, content creator, data visualizer, job radar, resume optimizer, and 19 more powerful tools. Boost your productivity and grow your business.",
  keywords: ["business automation", "dashboard", "seo analyzer", "content creator", "productivity tools", "business tools", "automation software"],
  authors: [{ name: "Amir" }],
  openGraph: {
    title: "Business Automation Dashboard - 24 Powerful Tools",
    description: "Transform your business with 24 powerful automation tools",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

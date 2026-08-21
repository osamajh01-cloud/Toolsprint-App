import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToolSprint - Free Online Tools",
  description: "Save hours with powerful online tools - Image Compressor and more",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="UZKhw7OgPL23rRoetYWHtIPHJ6Ymu8JZQqDvY0gFuiQ" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7621657262725624"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>{children}</body>
    </html>
  );
}

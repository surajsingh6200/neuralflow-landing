import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172B36",
};

export const metadata: Metadata = {
  title: "NeuralFlow — Next-Gen AI Data Automation Platform",
  description: "Transform your data workflows with NeuralFlow's AI-driven automation. 10x faster pipelines, zero-code integrations, and real-time intelligence for modern enterprises.",
  keywords: "AI automation, data platform, machine learning, workflow automation, enterprise AI",
  authors: [{ name: "NeuralFlow" }],
  creator: "NeuralFlow",
  publisher: "NeuralFlow",
  robots: "index, follow",
  metadataBase: new URL("https://neuralflow.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neuralflow.ai",
    title: "NeuralFlow — Next-Gen AI Data Automation Platform",
    description: "Transform your data workflows with AI-driven automation. 10x faster pipelines, zero-code integrations.",
    siteName: "NeuralFlow",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NeuralFlow AI Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow — Next-Gen AI Data Automation Platform",
    description: "Transform your data workflows with AI-driven automation.",
    images: ["/og-image.png"],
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
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="canonical" href="https://neuralflow.ai" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

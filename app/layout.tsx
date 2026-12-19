import type { Metadata, Viewport } from "next";
import "./globals.css";
import { description, siteUrl } from "./lib/site-identity";

const title = "Respire · Software Developer and Forester";
const images = [{
  url: "/images/respire.jpg", width: 1200, height: 630, type: "image/jpeg",
  alt: "Respire, Developer and Forester. MyAT’s Kasane Teto plush in front of Mount Kinabalu at dusk.",
}];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Respire",
  authors: [{ name: "Respire", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "/",
    siteName: "Respire",
    title,
    description,
    images,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images,
  },
  icons: {
    icon: "/images/teto.webp",
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        {children}
      </body>
    </html>
  );
}

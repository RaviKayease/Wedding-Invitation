import type { Metadata, Viewport } from "next";
import { wedding } from "@/data/wedding";
import { capsFont, displayFont, serifFont } from "@/lib/fonts";
import "./globals.css";

const { site } = wedding;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.title,
    type: "website",
    locale: site.locale.replace("-", "_"),
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#071d18",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={site.language}
      className={`${displayFont.variable} ${capsFont.variable} ${serifFont.variable} antialiased`}
    >
      <body className="min-h-svh bg-night font-serif text-ivory">{children}</body>
    </html>
  );
}

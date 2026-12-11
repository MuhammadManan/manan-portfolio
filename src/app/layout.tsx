import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/content";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.headline,
    images: [profile.photo],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1a2b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

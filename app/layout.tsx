import type { Metadata } from "next";
import localFont from "next/font/local";
import { brand } from "./catalog";
import "./globals.css";

const display = localFont({
  src: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-900-italic.woff2",
  variable: "--display",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--body",
});
const title = brand.name + " — " + brand.tagline + ".";
const description =
  "Discover the Motion Series, a fictional performance sportswear collection.";

const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const origin =
  process.env.SITE_URL ||
  (vercelHost
    ? `https://${vercelHost}`
    : `http://localhost:${process.env.PORT || 3000}`);

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  openGraph: { type: "website", siteName: brand.name, title, description },
  twitter: { card: "summary_large_image", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + " " + body.variable}>
      <body>{children}</body>
    </html>
  );
}

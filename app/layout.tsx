import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { NAME, SITE_URL } from "@/lib/content";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME}, full-stack engineer`, template: `%s | ${NAME}` },
  description:
    "Full-stack engineer in Jeddah. I build web and mobile products and the cloud they run on.",
  openGraph: { type: "website", siteName: NAME },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2438d6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}

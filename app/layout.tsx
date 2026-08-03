import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: { default: "SPF∞ — Maximum protection. Zero hesitation.", template: "%s — SPF∞" },
    description: "Smart, honest sun protection engineered to feel almost weightless. Maximum protection. Zero hesitation.",
    openGraph: {
      title: "SPF∞ — Maximum protection. Zero hesitation.",
      description: "Smart, honest sun protection engineered to feel almost weightless.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1736, height: 908, alt: "SPF∞ — Maximum protection. Zero hesitation." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "SPF∞ — Maximum protection. Zero hesitation.",
      description: "Smart, honest sun protection engineered to feel almost weightless.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}

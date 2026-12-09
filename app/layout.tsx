import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const title =
  "Jainkarn Pitakkaittikool | Software Engineer & Frontend Developer";
const description =
  "Melbourne-based Software Engineer specialising in React, TypeScript and modern web development. Explore my personal projects, professional experience and technical skills.";
const metadataUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  profile.siteUrl ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(metadataUrl),
  title,
  description,
  alternates: profile.siteUrl ? { canonical: "/" } : undefined,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_AU",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101113" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geist.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="jainkarn-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

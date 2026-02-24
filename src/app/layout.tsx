import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeInit } from "@/components/theme-init";
import { RouteProgress } from "@/components/ui/route-progress";
import "@/app/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: [ "latin" ],
  weight: [ "400", "500", "600", "700", "800" ],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexAgency",
  description: "The Ultimate Agency ERP & SaaS Platform",
  metadataBase: new URL("https://nexagency.app"),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0818" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning className={`scroll-smooth ${plusJakarta.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement,s=localStorage.getItem('nexagency-theme');if(s){try{var j=JSON.parse(s);if(j.state&&j.state.theme)d.setAttribute('data-theme',j.state.theme);}catch(e){}}})();`,
          }}
        />
      </head>
      <body className="font-sans">
        <ThemeInit />
        <Suspense fallback={null}>
          <RouteProgress />
        </Suspense>
        {children}
      </body>
    </html>
  );
}

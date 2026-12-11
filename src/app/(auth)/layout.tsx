import React from "react";
import { Metadata } from "next";

import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { GoogleAnalytics } from "@next/third-parties/google";

import { siteConfig } from "@/config/site.config";
import { env } from "@/env";

import { Toaster } from "@/ui";
import { Providers } from "@/providers";

import "@/tailwind";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to school management"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.locale} suppressHydrationWarning>
      <body className="flex min-h-screen w-full flex-col antialiased">
        <InitColorSchemeScript attribute="class" defaultMode="light" modeStorageKey="theme" />
        <Providers>
          {children}
          <Toaster richColors />
        </Providers>

        {env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}

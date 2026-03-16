import type { Metadata } from "next";
import { Suspense } from "react";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Footer } from "@/components/footer";
import { MotionProviders } from "@/components/motion-providers";
import { Navbar } from "@/components/navbar";
import { NavbarFallback } from "@/components/navbar-fallback";
import { OrganizerFrame } from "@/components/organizer-frame";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SPE HFTC 2025 Manuscript Reviews",
  description: "Manuscript reviews for SPE HFTC 2025",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sourceSans.variable} ${sourceSerif.variable} min-h-screen flex flex-col bg-zinc-50 font-body text-zinc-900 antialiased dark:bg-black dark:text-zinc-100`}
      >
        <MotionProviders>
          <NuqsAdapter>
            <Suspense
              fallback={
                <div className="relative flex min-h-screen flex-1 flex-col">
                  <NavbarFallback />
                  <main className="flex-1">
                    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                      <div className="h-8 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />
                    </div>
                  </main>
                  <Footer />
                </div>
              }
            >
              <OrganizerFrame>
                <Navbar />
                <Suspense
                  fallback={
                    <main className="flex-1">
                      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
                        <div className="h-8 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />
                      </div>
                    </main>
                  }
                >
                  <main className="flex-1">{children}</main>
                </Suspense>
                <Footer />
              </OrganizerFrame>
            </Suspense>
          </NuqsAdapter>
        </MotionProviders>
      </body>
    </html>
  );
}

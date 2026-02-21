import type { Metadata } from "next";
import { GTProvider } from "gt-next";
import { getGT } from "gt-next/server";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Disclaimer from "@/components/Disclaimer";
import "./globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const gt = await getGT();

  const title = gt("LinguaAcademy | General Translation");
  const description = gt(
    "Browse language courses, view class schedules, and track your learning progress at LinguaAcademy."
  );

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale,
      type: "website",
      siteName: "General Translation",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    alternates: {
      canonical: "https://language-school.generaltranslation.dev",
      languages: {
        en: "/en",
        es: "/es",
        fr: "/fr",
        ja: "/ja",
        zh: "/zh",
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body className="antialiased min-h-screen flex flex-col text-[#1B2A4A]">
        <GTProvider>
          <Disclaimer />
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </GTProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "@/app/globals.css";
import { montserrat } from "@/styles/font";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = isLocale(locale) ? dictionaries[locale] : dictionaries.es;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    icons: {
      icon: [
        { url: "/icons/app-icon.png", type: "image/png" },
        { url: "/icons/logo-camaleon-redondo-negro.webp", type: "image/webp" },
      ],
      shortcut: "/icons/app-icon.png",
      apple: "/apple-touch-icon.png",
    },
    keywords: dict.meta.keywords,
    alternates: {
      languages: {
        es: "/es",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} className={montserrat.variable}>
      <body className={`${montserrat.className} font-sans antialiased`}>
        <LocaleProvider locale={locale as Locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}

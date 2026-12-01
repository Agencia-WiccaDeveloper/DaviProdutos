import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const SITE_NAME = "DAVI PRODUTOS";
const SITE_DESCRIPTION =
  "Produtos profissionais para lavagem, limpeza e estética automotiva. Shampoos, ceras, descontaminantes, microfibras, acessórios e kits.";
const SITE_URL = "https://daviprodutos.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Lavagem e Estética Automotiva`,
    template: "%s | ${SITE_NAME}",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "produtos automotivos",
    "shampoo automotivo",
    "cera de carnauba",
    "descontaminante automotivo",
    "microfibra",
    "estética automotiva",
    "lavagem de carros",
    "detailing",
    "Davi Produtos",
  ],
  authors: [{ name: "DAVI PRODUTOS", url: SITE_URL }],
  creator: "DAVI PRODUTOS",
  publisher: "DAVI PRODUTOS",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME} — Lavagem e Estética Automotiva`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "DAVI PRODUTOS - Produtos Automotivos",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Lavagem e Estética Automotiva`,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "p4wfdMMt3rfdpzW3X-74B3L1kzlAdObisVLjMLhGyIo",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d4488",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${barlow.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/og-image.png`,
              description: SITE_DESCRIPTION,
              telephone: "(11) 99999-0000",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BR",
              },
              sameAs: [],
            }),
          }}
        />
        {/* Structured Data - Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/busca?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
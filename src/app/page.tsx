import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import {
  Beneficios,
  Categorias,
  Hero,
} from "@/components/store/home-sections";
import { ProductCarousel } from "@/components/store/product-carousel";
import { SectionHeader } from "@/components/store/section-header";
import { listarCategorias } from "@/services/categorias";
import {
  contarProdutosAtivos,
  listarDestaques,
  listarMaisVendidos,
  listarOfertas,
} from "@/services/produtos";

const SITE_NAME = "DAVI PRODUTOS";
const SITE_URL = "https://daviprodutos.vercel.app";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Produtos Automotivos Profissionais`,
  description:
    "Shampoos, ceras, descontaminantes, microfibras e acessórios para lavagem e estética automotiva. Frete grátis acima de R$ 199. Entrega em Jacareí, São José dos Campos e Caçapava.",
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
    "produtos para carro",
  ],
  openGraph: {
    title: `${SITE_NAME} — Produtos Automotivos Profissionais`,
    description:
      "Shampoos, ceras, descontaminantes, microfibras e acessórios para lavagem e estética automotiva.",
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
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Produtos Automotivos Profissionais`,
    description:
      "Shampoos, ceras, descontaminantes, microfibras e acessórios para lavagem e estética automotiva.",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function HomePage() {
  const [destaques, ofertas, maisVendidos, categorias, totalProdutos] =
    await Promise.all([
      listarDestaques(10),
      listarOfertas(8),
      listarMaisVendidos(8),
      listarCategorias(),
      contarProdutosAtivos(),
    ]);

  return (
    <>
      <Hero totalProdutos={totalProdutos} totalCategorias={categorias.length} />
      <Beneficios />
      <Categorias categorias={categorias} />

      <section aria-label="Produtos destacados" className="pb-10">
        <Container>
          <SectionHeader
            titulo="Destaques"
            subtitulo="Os preferidos da galera do detailing"
            href="/produtos"
          />
          <ProductCarousel produtos={destaques} />
        </Container>
      </section>

      <section
        aria-label="Ofertas"
        className="border-y border-brand-100 bg-brand-50/50 py-10"
      >
        <Container>
          <SectionHeader
            titulo="Ofertas da semana"
            subtitulo="Descontos reais por tempo limitado"
            href="/produtos?ofertas=1"
          />
          <ProductCarousel produtos={ofertas} />
        </Container>
      </section>

      <section aria-label="Mais vendidos" className="py-10">
        <Container>
          <SectionHeader
            titulo="Mais vendidos"
            subtitulo="O que os clientes mais levam"
            href="/produtos"
          />
          <ProductCarousel produtos={maisVendidos} />
        </Container>
      </section>
    </>
  );
}

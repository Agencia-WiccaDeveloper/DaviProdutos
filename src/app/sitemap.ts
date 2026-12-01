import type { MetadataRoute } from "next";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq } from "drizzle-orm";

const BASE_URL = "https://daviprodutos.vercel.app";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paginasEstaticas: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily" as ChangeFrequency,
      priority: 1,
    },
    {
      url: `${BASE_URL}/produtos`,
      lastModified: new Date(),
      changeFrequency: "daily" as ChangeFrequency,
      priority: 0.8,
    },
  ];

  // Buscar todos os produtos ativos
  const todosProdutos = await db
    .select({ slug: products.slug, updatedAt: products.updatedAt })
    .from(products)
    .where(eq(products.ativo, true));

  const urlsProdutos = todosProdutos.map((p) => ({
    url: `${BASE_URL}/produtos/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
    changeFrequency: "weekly" as ChangeFrequency,
    priority: 0.7,
  }));

  // Buscar todas as categorias
  const todasCategorias = await db
    .select({ slug: categories.slug, updatedAt: categories.updatedAt })
    .from(categories)
    .where(eq(categories.ativo, true));

  const urlsCategorias = todasCategorias.map((c) => ({
    url: `${BASE_URL}/produtos?categoria=${c.slug}`,
    lastModified: c.updatedAt ? new Date(c.updatedAt) : new Date(),
    changeFrequency: "weekly" as ChangeFrequency,
    priority: 0.6,
  }));

  return [...paginasEstaticas, ...urlsProdutos, ...urlsCategorias];
}
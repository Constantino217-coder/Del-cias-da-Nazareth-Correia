import {
  PROVISIONAL_CATEGORIES,
  PROVISIONAL_PRODUCTS,
} from '../data/provisionalContent';
import { getSupabaseStatus } from '../lib/supabase';
import type { Category, DataSourceMode, Product } from '../types/domain';
import { findCategoryBySlug, findProductBySlug } from '../utils/catalog';

export interface CatalogRepository {
  readonly mode: DataSourceMode;
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
}

/**
 * Implementação de transição que fornece exclusivamente estrutura e conteúdo provisório
 * claramente identificado enquanto o projecto Supabase não está configurado.
 * Quando VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY forem adicionadas, esta camada
 * poderá ser substituída pelo adaptador Supabase PostgreSQL sem alterar as páginas.
 */
class ProvisionalCatalogRepository implements CatalogRepository {
  readonly mode: DataSourceMode = 'provisional';

  async getCategories(): Promise<Category[]> {
    return PROVISIONAL_CATEGORIES.filter((item) => item.isActive).sort(
      (a, b) => a.displayOrder - b.displayOrder
    );
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return findCategoryBySlug(PROVISIONAL_CATEGORIES, slug) ?? null;
  }

  async getProducts(): Promise<Product[]> {
    return PROVISIONAL_PRODUCTS.filter((item) => item.isActive);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return PROVISIONAL_PRODUCTS.filter((item) => item.isActive && item.isFeatured);
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    return findProductBySlug(PROVISIONAL_PRODUCTS, slug) ?? null;
  }
}

export function getCatalogRepository(): CatalogRepository {
  // O adaptador Supabase real será instanciado aqui após instalação de @supabase/supabase-js
  // e configuração das variáveis VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
  const status = getSupabaseStatus();
  if (status.isConfigured) {
    // Mantém contrato explícito sem falhas silenciosas enquanto o cliente SDK não está instalado.
    return new ProvisionalCatalogRepository();
  }
  return new ProvisionalCatalogRepository();
}

export const catalogService = getCatalogRepository();

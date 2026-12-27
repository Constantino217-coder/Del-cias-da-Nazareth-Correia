import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { catalogService } from '../services/catalogService';
import type { Category, Product } from '../types/domain';
import { filterProducts, formatPriceLabel } from '../utils/catalog';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const selectedCategory = searchParams.get('categoria') ?? 'todos';

  useEffect(() => {
    let active = true;
    Promise.all([catalogService.getCategories(), catalogService.getProducts()])
      .then(([cats, prods]) => {
        if (!active) return;
        setCategories(cats);
        setProducts(prods);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterProducts(products, {
        categorySlug: selectedCategory,
        searchQuery,
      }),
    [products, selectedCategory, searchQuery]
  );

  function handleSelectCategory(slug: string) {
    if (slug === 'todos') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: slug });
    }
  }

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
          Montra comercial
        </p>
        <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          Catálogo de produtos
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57]">
          Consulte as linhas disponíveis sob encomenda. Todos os registos abaixo estão
          assinalados como conteúdo provisório enquanto preparamos a sincronização com o Supabase.
        </p>
      </div>

      {/* Barra de filtros e pesquisa */}
      <div className="border-y border-[#E6DFD5] py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtrar catálogo por categoria"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'todos'}
            onClick={() => handleSelectCategory('todos')}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'todos'
                ? 'bg-[#5C2A32] text-[#FAF8F5]'
                : 'text-[#665E57] hover:text-[#1F1B18] hover:bg-[#F4F0EA]'
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => handleSelectCategory(cat.slug)}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.slug
                  ? 'bg-[#5C2A32] text-[#FAF8F5]'
                  : 'text-[#665E57] hover:text-[#1F1B18] hover:bg-[#F4F0EA]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <label htmlFor="catalog-search" className="sr-only">
            Pesquisar no catálogo
          </label>
          <Search
            className="w-4 h-4 text-[#8A8179] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Pesquisar produto..."
            className="w-full h-10 pl-9 pr-9 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] placeholder:text-[#8A8179] focus:border-[#5C2A32] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpar pesquisa"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A8179] hover:text-[#1F1B18] p-1"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Contagem editorial */}
      <div className="flex items-center justify-between text-xs text-[#665E57]">
        <p className="tabular-nums">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'registo provisório' : 'registos provisórios'}
        </p>
        {(selectedCategory !== 'todos' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleSelectCategory('todos');
            }}
            className="text-[#5C2A32] hover:text-[#471F26] underline underline-offset-4 cursor-pointer"
          >
            Repor filtros
          </button>
        )}
      </div>

      {/* Grelha de produtos */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="space-y-3 animate-pulse">
              <div className="aspect-[4/3] bg-[#E8E1D7]" />
              <div className="h-4 w-1/3 bg-[#E8E1D7]" />
              <div className="h-6 w-2/3 bg-[#E8E1D7]" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4 border border-[#E6DFD5] bg-[#F4F0EA]/40 px-6">
          <h2 className="font-display text-2xl text-[#1F1B18]">
            Nenhum resultado encontrado
          </h2>
          <p className="text-sm text-[#665E57] max-w-md mx-auto">
            Não existem registos que correspondam à pesquisa actual. Limpe os filtros ou
            consulte todas as categorias disponíveis.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              handleSelectCategory('todos');
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] rounded-sm hover:bg-[#471F26] transition-colors cursor-pointer"
          >
            Mostrar todo o catálogo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/produtos/${product.slug}`}
              className="group flex flex-col border-b border-[#E6DFD5] pb-6 hover:border-[#5C2A32]/50 transition-colors"
            >
              <BrandImage
                src={product.imageUrl}
                alt={product.imageAlt}
                aspectClassName="aspect-[4/3]"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="pt-4 space-y-1.5 flex-1 flex flex-col">
                <p className="text-xs text-[#8A8179]">
                  {product.categoryName} <span aria-hidden="true">·</span> Provisório
                </p>
                <h2 className="font-display text-[22px] font-medium text-[#1F1B18] group-hover:text-[#5C2A32] transition-colors leading-snug">
                  {product.name}
                </h2>
                <p className="text-sm text-[#665E57] leading-relaxed flex-1">
                  {product.subtitle}
                </p>
                <div className="pt-3 flex items-center justify-between text-sm">
                  <span className="font-medium text-[#1F1B18] tabular-nums">
                    {formatPriceLabel(product.priceCents, product.currency)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5C2A32] group-hover:translate-x-0.5 transition-transform">
                    Ver detalhes
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <ProvisionalNotice />
    </div>
  );
}

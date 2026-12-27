import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { catalogService } from '../services/catalogService';
import type { Category } from '../types/domain';

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    catalogService.getCategories().then(setCategories);
  }, []);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-14">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
          Linhas de confeitaria
        </p>
        <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          Categorias de produtos
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57]">
          A estrutura do catálogo organiza as produções por ocasião e formato, facilitando a
          descoberta e o futuro carregamento dinâmico a partir do Supabase PostgreSQL.
        </p>
      </div>

      <div className="divide-y divide-[#E6DFD5] border-t border-[#E6DFD5]">
        {categories.map((category, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={category.id}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <BrandImage
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClassName="aspect-[4/3]"
                />
              </div>

              <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-1' : ''}`}>
                <p className="text-xs text-[#8A8179] tabular-nums">
                  {String(category.displayOrder).padStart(2, '0')} <span aria-hidden="true">·</span>{' '}
                  Conteúdo provisório
                </p>
                <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium text-[#1F1B18] leading-[1.12]">
                  {category.name}
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#665E57] max-w-[52ch]">
                  {category.description}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/catalogo?categoria=${category.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5C2A32] hover:text-[#471F26] transition-colors border-b border-[#5C2A32]/30 hover:border-[#5C2A32] pb-1"
                  >
                    <span>Explorar {category.name.toLowerCase()}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ProvisionalNotice />
    </div>
  );
}

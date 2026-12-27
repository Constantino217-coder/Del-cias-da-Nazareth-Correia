import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PROVISIONAL_MEDIA } from '../config/brand';
import { catalogService } from '../services/catalogService';
import type { Category, Product } from '../types/domain';
import { formatPriceLabel } from '../utils/catalog';

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Escolha da linha e formato',
    text: 'Explore bolos, doces, salgados, cupcakes e sobremesas para definir a base ideal da celebração.',
  },
  {
    number: '02.',
    title: 'Personalização por encomenda',
    text: 'Combinamos sabores, número de convidados, acabamentos visuais e data pretendida através de contacto directo.',
  },
  {
    number: '03.',
    title: 'Produção artesanal cuidada',
    text: 'Cada encomenda é preparada de propósito para o seu evento, garantindo frescura e apresentação.',
  },
] as const;

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([catalogService.getCategories(), catalogService.getFeaturedProducts()])
      .then(([cats, prods]) => {
        if (!active) return;
        setCategories(cats);
        setFeaturedProducts(prods);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Hero Editorial em duas colunas equilibradas */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-7 pb-14 md:pt-14 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5 sm:space-y-6">
            <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
              Confeitaria artesanal sob encomenda
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1F1B18] headline-balance">
              Doçaria pensada para celebrar cada mesa.
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#665E57] max-w-[46ch]">
              Bolos personalizados, doces finos, salgados de festa, cupcakes e sobremesas
              preparadas por encomenda para festas particulares e eventos especiais.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Link
                to="/catalogo"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 text-sm font-medium text-[#FAF8F5] bg-[#5C2A32] hover:bg-[#471F26] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-sm"
              >
                <span>Explorar catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contactos"
                className="inline-flex items-center justify-center py-2 text-sm font-medium text-[#1F1B18] hover:text-[#5C2A32] transition-colors border-b border-[#1F1B18]/30 hover:border-[#5C2A32] whitespace-nowrap shrink-0"
              >
                Solicitar orçamento
              </Link>
            </div>
            <p className="text-xs text-[#8A8179] pt-1">
              Fotografias e catálogo provisórios enquanto aguardamos o material oficial da marca.
            </p>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full flex flex-col">
              <BrandImage
                src={PROVISIONAL_MEDIA.heroCake}
                alt="Fotografia ilustrativa provisória de bolo artesanal de dois andares para celebração"
                aspectClassName="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                loading="eager"
              />
              <p className="mt-2.5 text-xs text-[#8A8179] flex items-center justify-between gap-4">
                <span>Imagem ilustrativa provisória · Bolos personalizados</span>
                <span className="hidden sm:inline">Acervo oficial em breve</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Linha de Categorias */}
      <section className="border-t border-[#E6DFD5] bg-[#F4F0EA]/60 py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <SectionHeading
            kicker="Especialidades da casa"
            title="Cinco linhas sob encomenda"
            description="Cada categoria é preparada de forma personalizada para se adaptar ao estilo do evento e ao número de convidados."
            actionLabel="Ver todas as categorias"
            actionTo="/categorias"
          />

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="space-y-3 animate-pulse">
                  <div className="aspect-[4/3] bg-[#E8E1D7]" />
                  <div className="h-5 w-1/3 bg-[#E8E1D7]" />
                  <div className="h-4 w-5/6 bg-[#E8E1D7]" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {categories.map((category, index) => (
                <Link
                  key={category.id}
                  to={`/catalogo?categoria=${category.slug}`}
                  className={`group flex flex-col ${index === 0 ? 'lg:col-span-2' : ''}`}
                >
                  <BrandImage
                    src={category.imageUrl}
                    alt={category.imageAlt}
                    aspectClassName={index === 0 ? 'aspect-[4/3] lg:aspect-[16/9]' : 'aspect-[4/3]'}
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="pt-4 space-y-1.5 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-medium text-[#1F1B18] group-hover:text-[#5C2A32] transition-colors">
                        {category.name}
                      </h3>
                      <span className="text-xs text-[#8A8179] tabular-nums">
                        {String(category.displayOrder).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#665E57] max-w-[54ch]">
                      {category.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Destaques provisórios do catálogo */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 md:py-24 space-y-10">
        <SectionHeading
          kicker="Montra em preparação"
          title="Selecção ilustrativa do catálogo"
          description="Exemplos estruturais que serão substituídos pelos produtos, descrições e fotografias reais através do painel administrativo."
          actionLabel="Abrir catálogo completo"
          actionTo="/catalogo"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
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
                  {product.categoryName} <span aria-hidden="true">·</span> Exemplo provisório
                </p>
                <h3 className="font-display text-[22px] font-medium text-[#1F1B18] group-hover:text-[#5C2A32] transition-colors leading-snug">
                  {product.name}
                </h3>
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

        <ProvisionalNotice />
      </section>

      {/* Processo de encomenda */}
      <section className="border-t border-[#E6DFD5] bg-[#1F1B18] text-[#FAF8F5] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#C8B18E]">
                Como encomendar
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#FAF8F5] headline-balance">
                Do primeiro contacto à entrega da celebração
              </h2>
            </div>
            <Link
              to="/contactos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#FAF8F5] text-[#1F1B18] hover:bg-[#EFE9E0] transition-colors whitespace-nowrap shrink-0 rounded-sm self-start md:self-auto"
            >
              <span>Enviar pedido de encomenda</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#FAF8F5]/15">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="space-y-3">
                <p className="font-display text-3xl text-[#C8B18E] tabular-nums">{step.number}</p>
                <h3 className="font-sans text-base font-semibold text-[#FAF8F5]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#D7CFC5] max-w-[38ch]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { contentService } from '../services/contentService';
import type { Promotion } from '../types/domain';

export function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    contentService
      .getPromotions()
      .then(setPromotions)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
          Campanhas e agenda
        </p>
        <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          Promoções e novidades
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57]">
          Acompanhamento de menus sazonais, edições especiais para épocas festivas e novidades
          publicadas directamente pela equipa da marca.
        </p>
      </div>

      {isLoading ? (
        <div className="h-48 bg-[#F4F0EA] animate-pulse" />
      ) : promotions.length === 0 ? (
        <div className="border-y border-[#E6DFD5] py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl text-[#1F1B18]">
              Sem promoções publicadas neste momento
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#665E57] max-w-[56ch]">
              Para respeitar o compromisso de não apresentar dados fictícios, esta secção não
              exibe campanhas simuladas. Assim que a tabela <code className="text-[13px] bg-[#F4F0EA] px-1.5 py-0.5">public.promotions</code>{' '}
              for ligada ao Supabase, as novidades e datas sazonais serão listadas aqui
              automaticamente.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/catalogo"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] hover:bg-[#471F26] transition-colors rounded-sm"
              >
                <span>Ver catálogo actual</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contactos"
                className="inline-flex items-center px-2 py-2.5 text-sm font-medium text-[#1F1B18] border-b border-[#1F1B18]/25 hover:border-[#5C2A32] hover:text-[#5C2A32] transition-colors"
              >
                Consultar disponibilidade
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F4F0EA] p-6 sm:p-8 space-y-3 text-sm text-[#665E57]">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#1F1B18]">
              Estrutura preparada para:
            </h3>
            <ul className="space-y-2 leading-relaxed">
              <li>01. Ementas sazonais (Natal, Páscoa e datas especiais)</li>
              <li>02. Condições para mesas completas de festa</li>
              <li>03. Avisos de agenda e janelas de encomenda</li>
              <li>04. Lançamento de novos sabores artesanais</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {promotions.map((promo) => (
            <article key={promo.id} className="border-b border-[#E6DFD5] pb-6 space-y-2">
              <h2 className="font-display text-2xl text-[#1F1B18]">{promo.title}</h2>
              <p className="text-sm text-[#665E57]">{promo.summary}</p>
            </article>
          ))}
        </div>
      )}

      <ProvisionalNotice message="Nenhuma promoção fictícia foi criada. Os registos serão geridos em /admin/promocoes após activação do Supabase." />
    </div>
  );
}

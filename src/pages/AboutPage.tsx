import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { BRAND_CONFIG, PROVISIONAL_MEDIA } from '../config/brand';

const PILLARS = [
  {
    index: '01.',
    title: 'Produção sob encomenda',
    description:
      'Cada pedido é planeado em função do evento, garantindo frescura e evitando desperdício.',
  },
  {
    index: '02.',
    title: 'Atenção à apresentação',
    description:
      'Acabamento cuidado e estética coerente com celebrações particulares, mesas de festa e eventos.',
  },
  {
    index: '03.',
    title: 'Acompanhamento próximo',
    description:
      'Comunicação directa com cada cliente para alinhar porções, sabores, restrições e prazos.',
  },
] as const;

export function AboutPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
            A marca
          </p>
          <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
            Sobre a {BRAND_CONFIG.brandName}
          </h1>
          <p className="text-[15px] leading-[1.7] text-[#665E57]">
            A {BRAND_CONFIG.brandName} nasce com o propósito de oferecer confeitaria artesanal
            personalizada — bolos, doces, salgados, cupcakes e sobremesas concebidos para festas,
            momentos familiares e eventos.
          </p>
          <p className="text-[15px] leading-[1.7] text-[#665E57]">
            Este espaço editorial está preparado para acolher a história real da fundadora, os
            marcos do percurso da marca, o logótipo definitivo e o retrato oficial da cozinha de
            produção assim que estes materiais forem disponibilizados.
          </p>
          <div className="pt-2">
            <Link
              to="/contactos"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#5C2A32] hover:text-[#471F26] border-b border-[#5C2A32]/30 hover:border-[#5C2A32] pb-1 transition-colors"
            >
              <span>Falar connosco sobre o seu evento</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <BrandImage
            src={PROVISIONAL_MEDIA.cakesCustom}
            alt="Fotografia ilustrativa provisória de bolo artesanal"
            aspectClassName="aspect-[4/3]"
          />
          <p className="text-xs text-[#8A8179]">
            Espaço reservado para fotografia institucional real da marca.
          </p>
        </div>
      </section>

      <section className="border-t border-[#E6DFD5] pt-14 space-y-10">
        <div className="max-w-xl space-y-2">
          <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
            Princípios de trabalho
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#1F1B18]">
            Compromisso com cada celebração
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2.5 border-t border-[#E6DFD5] pt-5">
              <p className="font-display text-2xl text-[#8E734E] tabular-nums">{pillar.index}</p>
              <h3 className="font-sans text-base font-semibold text-[#1F1B18]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#665E57]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ProvisionalNotice message="Texto institucional de estrutura provisória. Não foram inventadas datas de fundação, prémios nem testemunhos fictícios." />
    </div>
  );
}

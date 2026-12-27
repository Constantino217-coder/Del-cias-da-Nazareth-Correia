import { useEffect, useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { BRAND_CONFIG } from '../config/brand';
import { catalogService } from '../services/catalogService';
import type { Product } from '../types/domain';
import {
  buildProductInquiryMessage,
  buildWhatsAppUrl,
  formatPriceLabel,
} from '../utils/catalog';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedServing, setSelectedServing] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    catalogService
      .getProductBySlug(slug)
      .then((found) => {
        if (!active) return;
        setProduct(found);
        setSelectedServing(found?.servingOptions[0] ?? '');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
          <div className="lg:col-span-7 aspect-[4/3] bg-[#E8E1D7]" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-4 w-24 bg-[#E8E1D7]" />
            <div className="h-10 w-3/4 bg-[#E8E1D7]" />
            <div className="h-24 w-full bg-[#E8E1D7]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl text-[#1F1B18]">Produto não encontrado</h1>
        <p className="text-sm text-[#665E57]">
          O registo solicitado não está disponível neste momento.
        </p>
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] rounded-sm hover:bg-[#471F26] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar ao catálogo</span>
        </Link>
      </div>
    );
  }

  const inquiryMessage = buildProductInquiryMessage(product, selectedServing);
  const whatsappUrl = buildWhatsAppUrl(BRAND_CONFIG.whatsappNumber, inquiryMessage);

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 md:py-16 space-y-12">
      <div>
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#665E57] hover:text-[#1F1B18] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Voltar ao catálogo</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 space-y-3">
          <BrandImage
            src={product.imageUrl}
            alt={product.imageAlt}
            aspectClassName="aspect-[4/3]"
            loading="eager"
          />
          <p className="text-xs text-[#8A8179]">
            Fotografia ilustrativa provisória · Substituição automática após ligação ao Supabase Storage.
          </p>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-2 border-b border-[#E6DFD5] pb-5">
            <p className="text-xs text-[#8E734E]">
              {product.categoryName} <span aria-hidden="true">·</span> Registo provisório
            </p>
            <h1 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#1F1B18] headline-balance">
              {product.name}
            </h1>
            <p className="text-sm text-[#665E57]">{product.subtitle}</p>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs font-medium text-[#665E57]">Valor de referência</span>
            <span className="text-lg font-semibold text-[#1F1B18] tabular-nums">
              {formatPriceLabel(product.priceCents, product.currency)}
            </span>
          </div>

          <p className="text-[15px] leading-[1.7] text-[#665E57]">{product.description}</p>

          {product.servingOptions.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#1F1B18]">
                Formato / porções pretendidas
              </p>
              <div className="flex flex-wrap gap-2">
                {product.servingOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedServing(option)}
                    className={`px-3.5 py-2 text-xs font-medium border rounded-sm transition-colors cursor-pointer ${
                      selectedServing === option
                        ? 'border-[#5C2A32] bg-[#5C2A32] text-[#FAF8F5]'
                        : 'border-[#E6DFD5] bg-[#FFFFFF] text-[#1F1B18] hover:border-[#5C2A32]/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-[#E6DFD5] pt-5 space-y-3 text-xs text-[#665E57]">
            <p>
              <strong className="font-medium text-[#1F1B18]">Antecedência:</strong>{' '}
              {product.leadTimeNotice}
            </p>
            <p>
              <strong className="font-medium text-[#1F1B18]">Encomenda:</strong>{' '}
              Confirmada directamente com a marca. Sem pagamentos online neste website.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] hover:bg-[#471F26] transition-colors rounded-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Pedir informação via WhatsApp</span>
              </a>
            ) : (
              <Link
                to={`/contactos?produto=${encodeURIComponent(product.name)}&formato=${encodeURIComponent(selectedServing)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] hover:bg-[#471F26] transition-colors rounded-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Solicitar orçamento para este produto</span>
              </Link>
            )}

            {!whatsappUrl && (
              <p className="text-xs text-[#8A8179] text-center">
                O botão directo de WhatsApp Business será activado após configurar o número oficial.
              </p>
            )}
          </div>
        </div>
      </div>

      <ProvisionalNotice />
    </div>
  );
}

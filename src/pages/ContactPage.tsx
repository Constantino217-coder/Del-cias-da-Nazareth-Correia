import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { BRAND_CONFIG } from '../config/brand';
import type { InquiryPayload, ValidationErrors } from '../types/domain';
import {
  buildContactInquiryMessage,
  buildWhatsAppUrl,
  validateInquiryForm,
} from '../utils/catalog';

const CATEGORY_OPTIONS = ['Bolos', 'Doces', 'Salgados', 'Cupcakes', 'Sobremesas', 'Evento completo'];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('produto') ?? '';
  const initialFormat = searchParams.get('formato') ?? '';

  const [form, setForm] = useState<InquiryPayload>({
    name: '',
    phone: '',
    email: '',
    eventDate: '',
    category: initialProduct ? 'Bolos' : '',
    servings: initialFormat,
    message: initialProduct
      ? `Gostaria de solicitar informações sobre: ${initialProduct}.`
      : '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof InquiryPayload>(key: K, value: InquiryPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateInquiryForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setPreparedMessage(null);
      return;
    }

    setErrors({});
    setPreparedMessage(buildContactInquiryMessage(form));
    setCopied(false);
  }

  async function handleCopyMessage() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const whatsappUrl = preparedMessage
    ? buildWhatsAppUrl(BRAND_CONFIG.whatsappNumber, preparedMessage)
    : null;

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
          Atendimento e encomendas
        </p>
        <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          Contactos e pedidos
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57]">
          Preencha os detalhes do seu evento para preparar a mensagem de encomenda. A confirmação
          de agenda e valores é realizada directamente com a marca, sem pagamentos online.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Formulário validado */}
        <div className="lg:col-span-7">
          {preparedMessage ? (
            <div className="border border-[#E6DFD5] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#5C2A32]">
                  Pedido validado e pronto para envio
                </p>
                <h2 className="font-display text-3xl text-[#1F1B18]">
                  Resumo da sua mensagem
                </h2>
                <p className="text-sm text-[#665E57]">
                  Como o número oficial de WhatsApp Business e o servidor de mensagens ainda não
                  foram configurados, a mensagem abaixo foi preparada localmente sem gravar dados
                  numa base de dados fictícia.
                </p>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1F1B18] bg-[#FAF8F5] border border-[#E6DFD5] p-4">
                {preparedMessage}
              </pre>

              <div className="flex flex-wrap gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] hover:bg-[#471F26] transition-colors rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir no WhatsApp</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#E6DFD5] text-[#1F1B18] hover:border-[#5C2A32] transition-colors rounded-sm cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#5C2A32]" aria-hidden="true" />
                      <span>Mensagem copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar mensagem</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPreparedMessage(null)}
                  className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#665E57] hover:text-[#1F1B18] transition-colors cursor-pointer"
                >
                  Editar pedido
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#1F1B18]">
                    Nome completo *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                    placeholder="O seu nome"
                  />
                  {errors.name && (
                    <p id="error-name" className="text-xs text-[#8C2D2D]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#1F1B18]">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                    placeholder="Número de contacto"
                  />
                  {errors.phone && (
                    <p id="error-phone" className="text-xs text-[#8C2D2D]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#1F1B18]">
                    Email (opcional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                    placeholder="nome@dominio.pt"
                  />
                  {errors.email && (
                    <p id="error-email" className="text-xs text-[#8C2D2D]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-date" className="block text-xs font-medium text-[#1F1B18]">
                    Data pretendida (opcional)
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={form.eventDate}
                    onChange={(event) => updateField('eventDate', event.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="contact-category" className="block text-xs font-medium text-[#1F1B18]">
                    Categoria de interesse
                  </label>
                  <select
                    id="contact-category"
                    value={form.category}
                    onChange={(event) => updateField('category', event.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                  >
                    <option value="">Seleccionar categoria</option>
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-servings" className="block text-xs font-medium text-[#1F1B18]">
                    Convidados / formato estimado
                  </label>
                  <input
                    id="contact-servings"
                    type="text"
                    value={form.servings}
                    onChange={(event) => updateField('servings', event.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none"
                    placeholder="Ex.: 20 pessoas"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#1F1B18]">
                  Detalhes do pedido *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="w-full p-3.5 text-sm bg-[#FFFFFF] border border-[#E6DFD5] rounded-sm text-[#1F1B18] focus:border-[#5C2A32] focus:outline-none resize-y"
                  placeholder="Indique o tipo de celebração, preferências de sabor ou estilo pretendido."
                />
                {errors.message && (
                  <p id="error-message" className="text-xs text-[#8C2D2D]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[#5C2A32] text-[#FAF8F5] hover:bg-[#471F26] transition-colors rounded-sm cursor-pointer"
              >
                Preparar mensagem de encomenda
              </button>
            </form>
          )}
        </div>

        {/* Canais oficiais (sem dados fictícios) */}
        <aside className="lg:col-span-5 bg-[#F4F0EA] p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#1F1B18]">
            Canais oficiais da marca
          </h2>
          <dl className="divide-y divide-[#E6DFD5] text-sm">
            <div className="py-3.5 flex flex-col gap-1">
              <dt className="text-xs text-[#8A8179]">WhatsApp Business</dt>
              <dd className="text-[#1F1B18]">
                {BRAND_CONFIG.whatsappNumber ?? 'A configurar nas variáveis de ambiente'}
              </dd>
            </div>
            <div className="py-3.5 flex flex-col gap-1">
              <dt className="text-xs text-[#8A8179]">Email oficial</dt>
              <dd className="text-[#1F1B18]">
                {BRAND_CONFIG.contactEmail ?? 'A definir em /admin/configuracoes'}
              </dd>
            </div>
            <div className="py-3.5 flex flex-col gap-1">
              <dt className="text-xs text-[#8A8179]">Zona de atendimento / entrega</dt>
              <dd className="text-[#1F1B18]">
                {BRAND_CONFIG.locationLabel ?? 'A definir pela marca'}
              </dd>
            </div>
            <div className="py-3.5 flex flex-col gap-1">
              <dt className="text-xs text-[#8A8179]">Horário de resposta</dt>
              <dd className="text-[#1F1B18]">
                {BRAND_CONFIG.serviceHours ?? 'A definir pela marca'}
              </dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-[#665E57]">
            Por rigor, não incluímos números de telefone, moradas ou emails fictícios.
            Todos estes campos serão carregados a partir da tabela{' '}
            <code className="bg-[#FAF8F5] px-1 py-0.5">public.brand_settings</code> no Supabase.
          </p>
        </aside>
      </div>

      <ProvisionalNotice />
    </div>
  );
}

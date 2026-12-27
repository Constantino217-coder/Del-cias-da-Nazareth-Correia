import type { Category, GalleryItem, InquiryPayload, Product, ValidationErrors } from '../types/domain';

export function filterProducts(
  products: Product[],
  options: { categorySlug?: string; searchQuery?: string }
): Product[] {
  const category = (options.categorySlug ?? 'todos').trim().toLowerCase();
  const query = (options.searchQuery ?? '').trim().toLowerCase();

  return products.filter((product) => {
    if (!product.isActive) return false;
    const matchesCategory = category === 'todos' || product.categorySlug.toLowerCase() === category;
    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [
      product.name,
      product.subtitle,
      product.categoryName,
      product.description,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function findCategoryBySlug(categories: Category[], slug: string): Category | undefined {
  const normalized = slug.trim().toLowerCase();
  return categories.find((cat) => cat.slug.toLowerCase() === normalized);
}

export function findProductBySlug(products: Product[], slug: string): Product | undefined {
  const normalized = slug.trim().toLowerCase();
  return products.find((prod) => prod.slug.toLowerCase() === normalized);
}

export function filterGalleryItems(items: GalleryItem[], categorySlug: string): GalleryItem[] {
  const normalized = categorySlug.trim().toLowerCase();
  if (!normalized || normalized === 'todos') {
    return [...items].sort((a, b) => a.displayOrder - b.displayOrder);
  }
  return items
    .filter((item) => item.categorySlug.toLowerCase() === normalized)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function formatPriceLabel(priceCents: number | null, currency = 'EUR'): string {
  if (priceCents === null || !Number.isFinite(priceCents)) {
    return 'Sob consulta';
  }
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency,
  }).format(priceCents / 100);
}

export function buildWhatsAppUrl(rawPhone: string | null, message: string): string | null {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
}

export function buildProductInquiryMessage(product: Product, selectedServing?: string): string {
  const lines = [
    'Olá, gostaria de pedir informações sobre uma encomenda na Delícias da Nazareth Correia.',
    `Produto: ${product.name}`,
    `Categoria: ${product.categoryName}`,
  ];
  if (selectedServing) {
    lines.push(`Formato / porções pretendidas: ${selectedServing}`);
  }
  lines.push('Agradeço confirmação de disponibilidade e condições.');
  return lines.join('\n');
}

export function buildContactInquiryMessage(payload: InquiryPayload): string {
  const lines = [
    'Olá, envio um pedido de contacto através do website Delícias da Nazareth Correia.',
    `Nome: ${payload.name.trim()}`,
    `Telefone / WhatsApp: ${payload.phone.trim()}`,
  ];
  if (payload.email.trim()) {
    lines.push(`Email: ${payload.email.trim()}`);
  }
  if (payload.category.trim()) {
    lines.push(`Categoria de interesse: ${payload.category.trim()}`);
  }
  if (payload.eventDate.trim()) {
    lines.push(`Data pretendida: ${payload.eventDate.trim()}`);
  }
  if (payload.servings.trim()) {
    lines.push(`Número estimado de convidados / porções: ${payload.servings.trim()}`);
  }
  lines.push(`Detalhes do pedido: ${payload.message.trim()}`);
  return lines.join('\n');
}

export function validateInquiryForm(payload: InquiryPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Indique o seu nome (mínimo 2 caracteres).';
  }

  const phoneDigits = payload.phone.replace(/\D/g, '');
  if (!phoneDigits || phoneDigits.length < 9) {
    errors.phone = 'Indique um número de telefone ou WhatsApp válido.';
  }

  if (payload.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(payload.email.trim())) {
      errors.email = 'Indique um endereço de email válido.';
    }
  }

  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message = 'Descreva brevemente o pedido pretendido (mínimo 10 caracteres).';
  }

  return errors;
}

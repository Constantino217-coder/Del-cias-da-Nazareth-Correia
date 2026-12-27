import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactInquiryMessage,
  buildWhatsAppUrl,
  filterGalleryItems,
  filterProducts,
  formatPriceLabel,
  validateInquiryForm,
} from './catalog';
import type { GalleryItem, Product } from '../types/domain';

const sampleProducts: Product[] = [
  {
    id: '1',
    categoryId: 'c1',
    categorySlug: 'bolos',
    categoryName: 'Bolos',
    slug: 'bolo-a',
    name: 'Bolo de Amêndoa',
    subtitle: 'Personalizado',
    description: 'Bolo artesanal com creme de baunilha',
    servingOptions: ['10 fatias'],
    leadTimeNotice: 'Sob consulta',
    priceCents: null,
    currency: 'EUR',
    imageUrl: null,
    imageAlt: 'Bolo de amêndoa',
    isFeatured: true,
    isActive: true,
    isProvisional: true,
  },
  {
    id: '2',
    categoryId: 'c2',
    categorySlug: 'salgados',
    categoryName: 'Salgados',
    slug: 'salgados-festa',
    name: 'Sortido de Salgados',
    subtitle: 'Tabuleiro',
    description: 'Folhados e croquetes dourados',
    servingOptions: ['25 unidades'],
    leadTimeNotice: 'Sob consulta',
    priceCents: 2450,
    currency: 'EUR',
    imageUrl: null,
    imageAlt: 'Salgados',
    isFeatured: false,
    isActive: true,
    isProvisional: true,
  },
  {
    id: '3',
    categoryId: 'c2',
    categorySlug: 'salgados',
    categoryName: 'Salgados',
    slug: 'inactivo',
    name: 'Item Inactivo',
    subtitle: 'Oculto',
    description: 'Não deve aparecer',
    servingOptions: [],
    leadTimeNotice: 'Sob consulta',
    priceCents: null,
    currency: 'EUR',
    imageUrl: null,
    imageAlt: 'Oculto',
    isFeatured: false,
    isActive: false,
    isProvisional: true,
  },
];

test('filterProducts filters by active status, category, and search query', () => {
  assert.equal(filterProducts(sampleProducts, {}).length, 2);
  assert.equal(filterProducts(sampleProducts, { categorySlug: 'bolos' }).length, 1);
  assert.equal(filterProducts(sampleProducts, { searchQuery: 'croquetes' })[0]?.slug, 'salgados-festa');
  assert.equal(filterProducts(sampleProducts, { categorySlug: 'doces' }).length, 0);
});

test('filterGalleryItems sorts by displayOrder and respects category', () => {
  const items: GalleryItem[] = [
    {
      id: 'g2',
      categorySlug: 'bolos',
      categoryName: 'Bolos',
      title: 'Segundo',
      occasion: 'Evento',
      imageUrl: '/b.jpg',
      altText: 'b',
      displayOrder: 2,
      isProvisional: true,
    },
    {
      id: 'g1',
      categorySlug: 'doces',
      categoryName: 'Doces',
      title: 'Primeiro',
      occasion: 'Festa',
      imageUrl: '/a.jpg',
      altText: 'a',
      displayOrder: 1,
      isProvisional: true,
    },
  ];
  assert.equal(filterGalleryItems(items, 'todos')[0]?.id, 'g1');
  assert.equal(filterGalleryItems(items, 'bolos').length, 1);
});

test('formatPriceLabel handles null prices honestly as Sob consulta', () => {
  assert.equal(formatPriceLabel(null), 'Sob consulta');
  assert.match(formatPriceLabel(2450, 'EUR'), /24,50/);
});

test('buildWhatsAppUrl rejects empty or invalid numbers and encodes message', () => {
  assert.equal(buildWhatsAppUrl(null, 'Olá'), null);
  assert.equal(buildWhatsAppUrl('1234', 'Olá'), null);
  const url = buildWhatsAppUrl('+351 900 000 000', 'Olá, encomenda!');
  assert.equal(url, 'https://wa.me/351900000000?text=Ol%C3%A1%2C%20encomenda!');
});

test('validateInquiryForm validates required fields and email format', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    phone: '123',
    email: 'invalido',
    eventDate: '',
    category: 'Bolos',
    servings: '',
    message: 'curta',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const validPayload = {
    name: 'Ana Costa',
    phone: '910000000',
    email: '',
    eventDate: '2027-01-15',
    category: 'Bolos',
    servings: '20',
    message: 'Gostaria de informações sobre um bolo personalizado para festa.',
  };
  assert.equal(Object.keys(validateInquiryForm(validPayload)).length, 0);
  assert.match(buildContactInquiryMessage(validPayload), /Ana Costa/);
});

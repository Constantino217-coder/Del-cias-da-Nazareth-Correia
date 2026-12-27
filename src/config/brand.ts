import type { BrandSettings } from '../types/domain';

function readEnv(key: string): string | null {
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const raw = metaEnv?.[key];
  if (!raw || !raw.trim()) return null;
  return raw.trim();
}

export const PROVISIONAL_MEDIA = {
  heroCake: '/src/assets/images/hero_celebration_cake_1798409692813.jpg',
  cakesCustom: '/src/assets/images/cat_cakes_custom_1798409692228.jpg',
  sweetsFine: '/src/assets/images/cat_sweets_fine_1798409692812.jpg',
  savoriesParty: '/src/assets/images/cat_savories_party_1798409693162.jpg',
  cupcakesAtelier: '/src/assets/images/cat_cupcakes_atelier_1798409693330.jpg',
  dessertsGlass: '/src/assets/images/cat_desserts_glass_1798409693737.jpg',
} as const;

export const BRAND_CONFIG: BrandSettings = {
  brandName: 'Delícias da Nazareth Correia',
  shortWordmark: 'Delícias da Nazareth Correia',
  tagline: 'Confeitaria artesanal sob encomenda para celebrações particulares e eventos.',
  whatsappNumber: readEnv('VITE_WHATSAPP_NUMBER'),
  contactEmail: null, // A definir nas configurações da marca (Supabase)
  locationLabel: null, // A definir nas configurações da marca (Supabase)
  serviceHours: null, // A definir nas configurações da marca (Supabase)
  instagramUrl: null,
  facebookUrl: null,
  logoUrl: null, // Aguardando logótipo oficial da marca
};

export const PUBLIC_NAV_ITEMS = [
  { label: 'Catálogo', to: '/catalogo' },
  { label: 'Categorias', to: '/categorias' },
  { label: 'Galeria', to: '/galeria' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contactos', to: '/contactos' },
] as const;

export const ADMIN_MODULES = [
  {
    path: '/admin',
    key: 'dashboard',
    label: 'Visão geral',
    tableName: 'Resumo operacional',
    description: 'Painel preparado para métricas reais de catálogo, pedidos de contacto e promoções activas.',
    plannedActions: [
      'Resumo de produtos activos e inactivos',
      'Total de categorias e fotografias publicadas',
      'Promoções agendadas e em vigor',
      'Estado de ligação ao Supabase Storage',
    ],
  },
  {
    path: '/admin/produtos',
    key: 'produtos',
    label: 'Produtos',
    tableName: 'public.products',
    description: 'Criação, edição, destaque na página inicial, disponibilidade e gestão de imagens por produto.',
    plannedActions: [
      'Registar nome, categoria, descrição e porções',
      'Carregar fotografias para o bucket product-images',
      'Definir preço ou manter estado "Sob consulta"',
      'Controlar alergénios e antecedência mínima',
    ],
  },
  {
    path: '/admin/categorias',
    key: 'categorias',
    label: 'Categorias',
    tableName: 'public.categories',
    description: 'Organização editorial das famílias de produtos e ordem de apresentação na montra.',
    plannedActions: [
      'Ordenar exibição no catálogo e página inicial',
      'Editar título, slug e descrição de cada linha',
      'Activar ou ocultar categorias temporariamente',
      'Associar fotografia de capa representativa',
    ],
  },
  {
    path: '/admin/galeria',
    key: 'galeria',
    label: 'Galeria',
    tableName: 'public.gallery_items',
    description: 'Curadoria fotográfica de encomendas e eventos concluídos, associada por categoria.',
    plannedActions: [
      'Publicar fotografias reais via Supabase Storage',
      'Identificar ocasião e categoria do trabalho',
      'Reordenar fotografias em destaque',
      'Definir texto alternativo acessível (alt)',
    ],
  },
  {
    path: '/admin/promocoes',
    key: 'promocoes',
    label: 'Promoções',
    tableName: 'public.promotions',
    description: 'Gestão de campanhas sazonais, novidades e prazos de validade para divulgação.',
    plannedActions: [
      'Programar datas de início e fim',
      'Activar ou arquivar campanhas sazonais',
      'Associar imagem editorial da campanha',
      'Publicar notas de agenda e épocas festivas',
    ],
  },
  {
    path: '/admin/configuracoes',
    key: 'configuracoes',
    label: 'Configurações',
    tableName: 'public.brand_settings',
    description: 'Dados oficiais da marca, logótipo, número de WhatsApp Business e redes sociais.',
    plannedActions: [
      'Carregar logótipo oficial em brand-assets',
      'Configurar número de WhatsApp Business',
      'Definir email, zona de entrega e horário',
      'Actualizar ligações de Instagram e Facebook',
    ],
  },
] as const;

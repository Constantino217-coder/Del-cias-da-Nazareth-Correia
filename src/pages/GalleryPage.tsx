import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { BrandImage } from '../components/ui/BrandImage';
import { ProvisionalNotice } from '../components/ui/ProvisionalNotice';
import { catalogService } from '../services/catalogService';
import { contentService } from '../services/contentService';
import type { Category, GalleryItem } from '../types/domain';
import { filterGalleryItems } from '../utils/catalog';

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    Promise.all([contentService.getGalleryItems(), catalogService.getCategories()]).then(
      ([galleryItems, cats]) => {
        setItems(galleryItems);
        setCategories(cats);
      }
    );
  }, []);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  const filteredItems = useMemo(
    () => filterGalleryItems(items, selectedCategory),
    [items, selectedCategory]
  );

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#8E734E]">
          Portfólio visual
        </p>
        <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1B18] headline-balance">
          Galeria de trabalhos
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57]">
          Espaço reservado para apresentar fotografias reais de encomendas e mesas de eventos.
          As imagens actuais são ilustrativas e provisórias.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filtrar galeria por categoria"
        className="border-y border-[#E6DFD5] py-4 flex flex-wrap items-center gap-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'todos'}
          onClick={() => setSelectedCategory('todos')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === cat.slug
                ? 'bg-[#5C2A32] text-[#FAF8F5]'
                : 'text-[#665E57] hover:text-[#1F1B18] hover:bg-[#F4F0EA]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {filteredItems.map((item) => (
          <figure key={item.id} className="group space-y-3">
            <button
              type="button"
              onClick={() => setActiveItem(item)}
              aria-label={`Ampliar fotografia: ${item.title}`}
              className="block w-full text-left overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C2A32]"
            >
              <BrandImage
                src={item.imageUrl}
                alt={item.altText}
                aspectClassName="aspect-[4/3]"
                imgClassName="group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="space-y-1">
              <p className="text-xs text-[#8A8179]">
                {item.categoryName} <span aria-hidden="true">·</span> Provisório
              </p>
              <h2 className="font-display text-xl font-medium text-[#1F1B18] leading-snug">
                {item.title}
              </h2>
              <p className="text-xs text-[#665E57]">{item.occasion}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <ProvisionalNotice />

      {/* Lightbox acessível */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-[#1F1B18]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="bg-[#FAF8F5] max-w-4xl w-full p-4 sm:p-6 space-y-4 relative"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs text-[#8A8179]">
                  {activeItem.categoryName} <span aria-hidden="true">·</span> Imagem ilustrativa provisória
                </p>
                <h3 className="font-display text-2xl font-medium text-[#1F1B18]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Fechar ampliação"
                className="w-10 h-10 inline-flex items-center justify-center text-[#1F1B18] hover:bg-[#F4F0EA] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <BrandImage
              src={activeItem.imageUrl}
              alt={activeItem.altText}
              aspectClassName="aspect-[16/10]"
            />
            <p className="text-xs text-[#665E57]">{activeItem.occasion}</p>
          </div>
        </div>
      )}
    </div>
  );
}

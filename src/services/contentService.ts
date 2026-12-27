import { PROVISIONAL_GALLERY, PROVISIONAL_PROMOTIONS } from '../data/provisionalContent';
import type { DataSourceMode, GalleryItem, Promotion } from '../types/domain';

export interface ContentRepository {
  readonly mode: DataSourceMode;
  getGalleryItems(): Promise<GalleryItem[]>;
  getPromotions(): Promise<Promotion[]>;
}

class ProvisionalContentRepository implements ContentRepository {
  readonly mode: DataSourceMode = 'provisional';

  async getGalleryItems(): Promise<GalleryItem[]> {
    return [...PROVISIONAL_GALLERY].sort((a, b) => a.displayOrder - b.displayOrder);
  }

  async getPromotions(): Promise<Promotion[]> {
    return [...PROVISIONAL_PROMOTIONS];
  }
}

export const contentService: ContentRepository = new ProvisionalContentRepository();

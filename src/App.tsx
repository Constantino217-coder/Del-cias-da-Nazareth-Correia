import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminLayout } from './components/layout/AdminLayout';
import { PublicLayout } from './components/layout/PublicLayout';
import { AboutPage } from './pages/AboutPage';
import { AdminModulePage } from './pages/admin/AdminModulePage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { PromotionsPage } from './pages/PromotionsPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Estrutura pública */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/categorias" element={<CategoriesPage />} />
          <Route path="/produtos/:slug" element={<ProductDetailPage />} />
          <Route path="/galeria" element={<GalleryPage />} />
          <Route path="/promocoes" element={<PromotionsPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/contactos" element={<ContactPage />} />
        </Route>

        {/* Arquitectura preparada para futura área privada em /admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminModulePage moduleKey="dashboard" />} />
          <Route path="produtos" element={<AdminModulePage moduleKey="produtos" />} />
          <Route path="categorias" element={<AdminModulePage moduleKey="categorias" />} />
          <Route path="galeria" element={<AdminModulePage moduleKey="galeria" />} />
          <Route path="promocoes" element={<AdminModulePage moduleKey="promocoes" />} />
          <Route path="configuracoes" element={<AdminModulePage moduleKey="configuracoes" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

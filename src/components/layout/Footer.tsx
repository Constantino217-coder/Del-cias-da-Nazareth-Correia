import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brand';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6DFD5] bg-[#F4F0EA]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="font-display text-2xl font-semibold text-[#1F1B18] inline-block"
            >
              {BRAND_CONFIG.brandName}
            </Link>
            <p className="text-sm leading-relaxed text-[#665E57] max-w-sm">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-xs text-[#8A8179] pt-2">
              Logótipo e fotografias reais em fase de integração.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#1F1B18]">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-sm text-[#665E57]">
              <li>
                <Link to="/catalogo" className="hover:text-[#1F1B18] transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/categorias" className="hover:text-[#1F1B18] transition-colors">
                  Categorias
                </Link>
              </li>
              <li>
                <Link to="/galeria" className="hover:text-[#1F1B18] transition-colors">
                  Galeria
                </Link>
              </li>
              <li>
                <Link to="/promocoes" className="hover:text-[#1F1B18] transition-colors">
                  Promoções e novidades
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#1F1B18]">
              Marca e contactos
            </h3>
            <ul className="space-y-2.5 text-sm text-[#665E57]">
              <li>
                <Link to="/sobre" className="hover:text-[#1F1B18] transition-colors">
                  Sobre a marca
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="hover:text-[#1F1B18] transition-colors">
                  Pedidos de encomenda
                </Link>
              </li>
              <li>
                <span className="text-[#8A8179]">
                  WhatsApp Business:{' '}
                  {BRAND_CONFIG.whatsappNumber ? BRAND_CONFIG.whatsappNumber : 'a configurar'}
                </span>
              </li>
              <li>
                <span className="text-[#8A8179]">
                  Email:{' '}
                  {BRAND_CONFIG.contactEmail ? BRAND_CONFIG.contactEmail : 'a configurar'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E6DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#665E57]">
          <p className="tabular-nums">
            © {currentYear} {BRAND_CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-5">
            <span>Encomendas sob consulta · Sem pagamentos online</span>
            <Link
              to="/admin"
              className="text-[#665E57] hover:text-[#1F1B18] transition-colors underline underline-offset-4 decoration-[#E6DFD5] hover:decoration-[#1F1B18]"
            >
              Área reservada
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

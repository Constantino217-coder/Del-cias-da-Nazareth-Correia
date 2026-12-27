import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND_CONFIG, PUBLIC_NAV_ITEMS } from '../../config/brand';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E6DFD5]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zona 1: Wordmark em linha única */}
        <Link
          to="/"
          className="font-display text-xl sm:text-[23px] font-semibold tracking-[-0.01em] text-[#1F1B18] whitespace-nowrap shrink-0 hover:text-[#5C2A32] transition-colors"
        >
          {BRAND_CONFIG.shortWordmark}
        </Link>

        {/* Zona 2: 5 ligações de navegação em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#665E57]"
        >
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isActive
                    ? 'text-[#1F1B18] border-[#5C2A32]'
                    : 'border-transparent hover:text-[#1F1B18] hover:border-[#E6DFD5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zona 3: 1 acção principal + gatilho de menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contactos"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF8F5] bg-[#5C2A32] hover:bg-[#471F26] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-sm"
          >
            Encomendar
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1F1B18] hover:bg-[#F4F0EA] transition-colors rounded-sm"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Gaveta mobile acessível */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="lg:hidden border-t border-[#E6DFD5] bg-[#FAF8F5] px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#E6DFD5]/70">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3.5 text-[15px] font-medium transition-colors flex items-center justify-between ${
                    isActive ? 'text-[#5C2A32]' : 'text-[#1F1B18] hover:text-[#5C2A32]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/promocoes"
              className={({ isActive }) =>
                `py-3.5 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-[#5C2A32]' : 'text-[#1F1B18] hover:text-[#5C2A32]'
                }`
              }
            >
              Promoções
            </NavLink>
          </div>
          <div className="pt-4 mt-2 border-t border-[#E6DFD5]">
            <Link
              to="/contactos"
              className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FAF8F5] bg-[#5C2A32] hover:bg-[#471F26] transition-colors rounded-sm"
            >
              Pedir encomenda
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

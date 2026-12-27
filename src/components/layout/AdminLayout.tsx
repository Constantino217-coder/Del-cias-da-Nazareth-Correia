import { ArrowLeft, LayoutDashboard, FolderTree, Images, Package, Settings, Tag } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ADMIN_MODULES, BRAND_CONFIG } from '../../config/brand';

const MODULE_ICONS = {
  dashboard: LayoutDashboard,
  produtos: Package,
  categorias: FolderTree,
  galeria: Images,
  promocoes: Tag,
  configuracoes: Settings,
} as const;

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1B18] flex flex-col lg:flex-row">
      <aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-[#E6DFD5] bg-[#F4F0EA] flex flex-col">
        <div className="px-6 py-5 border-b border-[#E6DFD5]">
          <Link to="/" className="font-display text-xl font-semibold text-[#1F1B18] block">
            {BRAND_CONFIG.shortWordmark}
          </Link>
          <p className="text-xs text-[#665E57] mt-1">
            Arquitectura da área privada
          </p>
        </div>

        <nav aria-label="Módulos administrativos" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {ADMIN_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.key];
            return (
              <NavLink
                key={mod.key}
                to={mod.path}
                end={mod.path === '/admin'}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#FAF8F5] text-[#5C2A32]'
                      : 'text-[#665E57] hover:text-[#1F1B18] hover:bg-[#FAF8F5]/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{mod.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-6 py-4 border-t border-[#E6DFD5] hidden lg:block">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#665E57] hover:text-[#1F1B18] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voltar ao website público</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 border-b border-[#E6DFD5] bg-[#FAF8F5] px-5 sm:px-8 flex items-center justify-between gap-4">
          <p className="text-xs text-[#665E57] truncate">
            Acesso protegido · Aguarda Supabase Authentication
          </p>
          <Link
            to="/"
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#5C2A32] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Site</span>
          </Link>
        </header>

        <main className="flex-1 px-5 sm:px-8 lg:px-12 py-10 max-w-5xl w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

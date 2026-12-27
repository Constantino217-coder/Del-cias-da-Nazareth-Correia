import { Shield } from 'lucide-react';
import { ADMIN_MODULES } from '../../config/brand';
import { getSupabaseStatus } from '../../lib/supabase';

interface AdminModulePageProps {
  moduleKey: (typeof ADMIN_MODULES)[number]['key'];
}

export function AdminModulePage({ moduleKey }: AdminModulePageProps) {
  const currentModule =
    ADMIN_MODULES.find((item) => item.key === moduleKey) ?? ADMIN_MODULES[0];
  const supabaseStatus = getSupabaseStatus();

  return (
    <div className="space-y-10">
      <div className="space-y-3 border-b border-[#E6DFD5] pb-6">
        <p className="text-xs font-medium tracking-[0.06em] text-[#8E734E]">
          Módulo previsto · {currentModule.tableName}
        </p>
        <h1 className="font-display text-4xl font-medium text-[#1F1B18]">
          {currentModule.label}
        </h1>
        <p className="text-[15px] leading-[1.65] text-[#665E57] max-w-2xl">
          {currentModule.description}
        </p>
      </div>

      <div className="border border-[#E6DFD5] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
        <Shield className="w-5 h-5 text-[#5C2A32] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="font-sans text-base font-semibold text-[#1F1B18]">
            Autenticação real necessária antes de activar a gestão
          </h2>
          <p className="text-sm leading-relaxed text-[#665E57]">
            Por segurança e de acordo com os requisitos do projecto, não foi implementada
            autenticação fictícia nem persistência em <code className="bg-[#F4F0EA] px-1.5 py-0.5 text-xs">localStorage</code>.
            A área privada ficará operacional após ligar o projecto ao Supabase Authentication
            e aplicar as políticas RLS documentadas em <code className="bg-[#F4F0EA] px-1.5 py-0.5 text-xs">supabase/schema.sql</code>.
          </p>
          <p className="text-xs text-[#665E57] pt-1">
            Variáveis públicas de ambiente:{' '}
            {supabaseStatus.isConfigured
              ? 'VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY detectadas (falta activar adaptador SDK).'
              : 'VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY ainda não definidas.'}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-2xl font-medium text-[#1F1B18]">
          Operações planeadas para este módulo
        </h2>
        <ul className="divide-y divide-[#E6DFD5] border-y border-[#E6DFD5]">
          {currentModule.plannedActions.map((action, index) => (
            <li key={action} className="py-3.5 flex items-baseline gap-4 text-sm text-[#1F1B18]">
              <span className="text-xs text-[#8E734E] tabular-nums shrink-0">
                {String(index + 1).padStart(2, '0')}.
              </span>
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

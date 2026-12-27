import { Info } from 'lucide-react';

interface ProvisionalNoticeProps {
  message?: string;
  className?: string;
}

export function ProvisionalNotice({
  message = 'Conteúdo e imagens provisórias de demonstração enquanto aguardamos o logótipo, fotografias reais e catálogo definitivo.',
  className = '',
}: ProvisionalNoticeProps) {
  return (
    <div
      role="note"
      className={`border-y border-[#E6DFD5] py-3 flex items-start sm:items-center gap-3 text-xs leading-relaxed text-[#665E57] ${className}`}
    >
      <Info className="w-4 h-4 shrink-0 text-[#8E734E] mt-0.5 sm:mt-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

interface TopNavProps {
  onGoHome: () => void;
  onFocusSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function TopNav({ onGoHome, onFocusSearch, onNavigateSection }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E7E3] bg-[#F7F8F6]/95 backdrop-blur-sm dark:border-[#24332A] dark:bg-[#0D1410]/95">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-2xl font-semibold tracking-tight text-[#16211B] dark:text-[#ECF1ED] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B45] dark:focus-visible:outline-[#4ADE80]"
        >
          Delícia
        </button>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526058] dark:text-[#A8B7AE]"
        >
          <button
            type="button"
            onClick={onFocusSearch}
            className="hover:text-[#16211B] dark:hover:text-[#ECF1ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pesquisar
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('catalogo')}
            className="hover:text-[#16211B] dark:hover:text-[#ECF1ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Catálogo
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('objetivos')}
            className="hover:text-[#16211B] dark:hover:text-[#ECF1ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Objetivos
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('fontes')}
            className="hover:text-[#16211B] dark:hover:text-[#ECF1ED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sobre as fontes
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onFocusSearch}
            className="rounded-lg bg-[#1E6B45] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#175536] dark:bg-[#227D4F] dark:hover:bg-[#1B6740] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B45] dark:focus-visible:outline-[#4ADE80]"
          >
            Consultar alimento
          </button>
        </div>
      </div>
    </header>
  );
}

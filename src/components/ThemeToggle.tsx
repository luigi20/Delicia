import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
}

export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Alternar tema de exibição"
      className="inline-flex items-center gap-1 rounded-lg bg-[#EAEFEA] p-1 dark:bg-[#1A2620]"
    >
      <button
        type="button"
        onClick={() => onChange('light')}
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          theme === 'light'
            ? 'bg-white text-[#16211B] shadow-xs'
            : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Claro</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('dark')}
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          theme === 'dark'
            ? 'bg-[#0D1410] text-[#ECF1ED] shadow-xs ring-1 ring-[#2B3D33]'
            : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Escuro</span>
      </button>
    </div>
  );
}

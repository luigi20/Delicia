import { useState, type CSSProperties } from 'react';
import type { FoodCategory, FoodItem } from '../types/food';

interface FoodVisualProps {
  food: FoodItem;
  className?: string;
  compact?: boolean;
}

function CategoryBotanicalMark({ category }: { category: FoodCategory }) {
  switch (category) {
    case 'Frutas':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="32" cy="36" r="18" stroke="currentColor" strokeWidth="2.2" />
          <path d="M32 18C32 12 37 8 42 8C42 13 38 18 32 18Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M25 32C25 27 28 24 31 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Hortaliças':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M18 46C18 28 30 16 48 16C48 34 36 46 18 46Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 46L40 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 37V28M34 30H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Cereais e Tubérculos':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M32 12V52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 24C24 24 20 19 20 14C26 14 32 18 32 24Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 24C40 24 44 19 44 14C38 14 32 18 32 24Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 36C24 36 20 31 20 26C26 26 32 30 32 36Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M32 36C40 36 44 31 44 26C38 26 32 30 32 36Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'Proteínas':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <ellipse cx="32" cy="34" rx="16" ry="20" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32" cy="38" r="7" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'Leguminosas':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M14 44C18 26 32 16 50 18C46 36 32 46 14 44Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="26" cy="36" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="34" cy="30" r="3.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="42" cy="24" r="3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'Gorduras Boas e Sementes':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M32 14C32 14 46 28 46 38C46 45.7 39.7 52 32 52C24.3 52 18 45.7 18 38C18 28 32 14 32 14Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 39C26 42.3 28.7 45 32 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Laticínios':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
          <path d="M22 20H42L45 48C45 50.2 43.2 52 41 52H23C20.8 52 19 50.2 19 48L22 20Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M21 31C26 29 38 33 43 31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function FoodVisual({ food, className = '', compact = false }: FoodVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (food.imageUrl && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFF3EE] dark:bg-[#19261F] ${className}`}>
        <img
          src={food.imageUrl}
          alt={`${food.name} — ${food.preparationState}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const paletteVars = {
    '--card-bg': food.botanicalPalette.bg,
    '--card-fg': food.botanicalPalette.fg,
    '--card-accent': food.botanicalPalette.accent,
  } as CSSProperties;

  return (
    <div
      style={paletteVars}
      className={`relative flex flex-col justify-between overflow-hidden bg-[var(--card-bg)] text-[var(--card-fg)] dark:bg-[#1A2620] dark:text-[#DCE6DF] ${compact ? 'p-4' : 'p-6'} ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium tracking-wide">
          {food.category}
        </span>
        <span className="font-mono text-xs tabular-nums dark:text-[#A8B7AE]">
          {food.calories.per100g} kcal / 100 g
        </span>
      </div>

      <div className="my-auto flex items-center justify-center py-3 text-[var(--card-accent)] dark:text-[#6EE7B7]">
        <CategoryBotanicalMark category={food.category} />
      </div>

      <div className="flex items-end justify-between gap-2">
        <span className="font-display text-lg font-medium leading-tight truncate">
          {food.name}
        </span>
      </div>
    </div>
  );
}

import { Search, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { FoodItem } from '../types/food';
import { searchFoods } from '../utils/searchFoods';

interface FoodSearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmitSearch: (value: string) => void;
  onSelectFood: (food: FoodItem) => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  quickExamples?: string[];
  validationError?: string | null;
}

export function FoodSearchBar({
  query,
  onQueryChange,
  onSubmitSearch,
  onSelectFood,
  inputRef,
  quickExamples = ['Maçã', 'Pera', 'Banana', 'Abacate', 'Batata-doce'],
  validationError,
}: FoodSearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const suggestions = query.trim().length > 0 ? searchFoods(query).slice(0, 6) : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
      onSelectFood(suggestions[highlightedIndex]);
      setIsOpen(false);
      return;
    }
    setIsOpen(false);
    onSubmitSearch(query);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || suggestions.length === 0) {
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  }

  return (
    <div ref={containerRef} className="w-full">
      <form onSubmit={handleFormSubmit} noValidate className="relative">
        <label htmlFor="food-search-input" className="sr-only">
          Pesquisar alimento pelo nome
        </label>
        <div className="flex items-stretch rounded-xl border border-[#C7D1C9] bg-white shadow-xs transition-colors focus-within:border-[#1E6B45] focus-within:ring-2 focus-within:ring-[#1E6B45]/15 dark:border-[#2C3E34] dark:bg-[#151F1A] dark:focus-within:border-[#4ADE80] dark:focus-within:ring-[#4ADE80]/20">
          <div className="flex items-center pl-4 text-[#526058] dark:text-[#A8B7AE]">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <input
            id="food-search-input"
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={isOpen && suggestions.length > 0}
            aria-controls={listboxId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setIsOpen(true);
              setHighlightedIndex(-1);
            }}
            onFocus={() => {
              if (query.trim().length > 0) setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Digite um alimento: maçã, pera, banana, abacate..."
            className="min-w-0 flex-1 bg-transparent px-3.5 py-3.5 text-base text-[#16211B] placeholder:text-[#76857D] focus:outline-none dark:text-[#ECF1ED] dark:placeholder:text-[#7E9287]"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onQueryChange('');
                setIsOpen(false);
                setHighlightedIndex(-1);
                inputRef?.current?.focus();
              }}
              aria-label="Limpar campo de pesquisa"
              className="flex items-center px-2.5 text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="m-1.5 rounded-lg bg-[#1E6B45] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#175536] dark:bg-[#227D4F] dark:hover:bg-[#1B6740] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B45] dark:focus-visible:outline-[#4ADE80]"
          >
            Pesquisar
          </button>
        </div>

        {isOpen && suggestions.length > 0 && (
          <ul
            id={listboxId}
            role="listbox"
            className="absolute left-0 right-0 z-20 mt-2 max-h-80 overflow-y-auto rounded-xl border border-[#D3DBD5] bg-white py-1.5 shadow-lg dark:border-[#2B3D33] dark:bg-[#151F1A]"
          >
            {suggestions.map((food, index) => (
              <li key={food.id} role="option" aria-selected={index === highlightedIndex}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectFood(food);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                    index === highlightedIndex
                      ? 'bg-[#EFF3EE] text-[#16211B] dark:bg-[#1F2E26] dark:text-[#ECF1ED]'
                      : 'hover:bg-[#F7F8F6] text-[#16211B] dark:hover:bg-[#1A2720] dark:text-[#ECF1ED]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-[#16211B] dark:text-[#ECF1ED] truncate">
                      {food.name}
                    </div>
                    <div className="text-xs text-[#526058] dark:text-[#A8B7AE] truncate">
                      {food.category} · {food.preparationState}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#1E6B45] dark:text-[#4ADE80] tabular-nums whitespace-nowrap shrink-0">
                    {food.calories.per100g} kcal / 100 g
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      {validationError && (
        <p role="alert" className="mt-2.5 text-sm font-medium text-[#B45309] dark:text-[#FBBF24]">
          {validationError}
        </p>
      )}

      {quickExamples.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#526058] dark:text-[#A8B7AE]">
          <span>Exemplos rápidos:</span>
          {quickExamples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => {
                onQueryChange(example);
                onSubmitSearch(example);
                setIsOpen(false);
              }}
              className="font-medium text-[#1E6B45] underline decoration-[#1E6B45]/35 underline-offset-4 transition-colors hover:text-[#16211B] hover:decoration-[#16211B] dark:text-[#4ADE80] dark:decoration-[#4ADE80]/40 dark:hover:text-[#ECF1ED] dark:hover:decoration-[#ECF1ED] whitespace-nowrap cursor-pointer"
            >
              {example}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

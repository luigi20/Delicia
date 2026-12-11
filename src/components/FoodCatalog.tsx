import { SearchX } from 'lucide-react';
import { DIET_GOAL_LABELS, FOOD_CATEGORIES } from '../data/foods';
import type { DietGoalKey, FoodCategory, FoodItem } from '../types/food';
import { FoodVisual } from './FoodVisual';

interface FoodCatalogProps {
  foods: FoodItem[];
  activeQuery: string | null;
  selectedCategory: FoodCategory | 'Todos';
  selectedGoal: DietGoalKey | 'todos';
  onCategoryChange: (cat: FoodCategory | 'Todos') => void;
  onGoalChange: (goal: DietGoalKey | 'todos') => void;
  onSelectFood: (food: FoodItem) => void;
  onClearSearch: () => void;
  onQuickSearch: (term: string) => void;
}

export function FoodCatalog({
  foods,
  activeQuery,
  selectedCategory,
  selectedGoal,
  onCategoryChange,
  onGoalChange,
  onSelectFood,
  onClearSearch,
  onQuickSearch,
}: FoodCatalogProps) {
  const isSearchMode = activeQuery !== null && activeQuery.trim().length > 0;
  const goalKeys: DietGoalKey[] = [
    'emagrecimento',
    'massa_muscular',
    'saciedade',
    'alimentacao_equilibrada',
  ];

  return (
    <section id="catalogo" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
      {isSearchMode ? (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E7E3] pb-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#16211B]">
              Resultados para &ldquo;{activeQuery}&rdquo;
            </h2>
            <p className="mt-1 text-sm text-[#526058] tabular-nums">
              {foods.length === 0
                ? 'Nenhum alimento correspondente encontrado na base atual.'
                : `${foods.length} ${foods.length === 1 ? 'alimento encontrado' : 'alimentos encontrados'}. Selecione para ver a ficha completa.`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClearSearch}
            className="rounded-lg border border-[#C7D1C9] bg-white px-4 py-2 text-sm font-medium text-[#16211B] transition-colors hover:bg-[#EFF3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Limpar pesquisa
          </button>
        </div>
      ) : (
        <div className="mb-8 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#16211B] sm:text-3xl">
                Catálogo educativo de alimentos
              </h2>
              <p className="mt-1 text-sm text-[#526058]">
                Explore por grupo alimentar ou objetivo nutricional para consultar calorias, nutrientes, cuidados e dicas.
              </p>
            </div>
            <span className="font-mono text-xs text-[#526058] tabular-nums whitespace-nowrap">
              {foods.length} {foods.length === 1 ? 'alimento exibido' : 'alimentos exibidos'}
            </span>
          </div>

          {/* Filtro por categoria */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EAEFEA] p-1.5">
            <button
              type="button"
              onClick={() => onCategoryChange('Todos')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'Todos'
                  ? 'bg-white text-[#16211B] shadow-xs'
                  : 'text-[#526058] hover:text-[#16211B]'
              }`}
            >
              Todos os grupos
            </button>
            {FOOD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#16211B] shadow-xs'
                    : 'text-[#526058] hover:text-[#16211B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Filtro por objetivo alimentar */}
          <div id="objetivos" className="scroll-mt-24 flex flex-wrap items-center gap-3 pt-1">
            <span className="text-xs font-medium text-[#526058]">
              Filtrar por objetivo:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onGoalChange('todos')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedGoal === 'todos'
                    ? 'border-[#1E6B45] bg-[#1E6B45] text-white'
                    : 'border-[#D3DBD5] bg-white text-[#38463F] hover:border-[#1E6B45]'
                }`}
              >
                Todos os objetivos
              </button>
              {goalKeys.map((goalKey) => (
                <button
                  key={goalKey}
                  type="button"
                  onClick={() => onGoalChange(goalKey)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedGoal === goalKey
                      ? 'border-[#1E6B45] bg-[#1E6B45] text-white'
                      : 'border-[#D3DBD5] bg-white text-[#38463F] hover:border-[#1E6B45]'
                  }`}
                >
                  {DIET_GOAL_LABELS[goalKey]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Estado "não encontrado" */}
      {foods.length === 0 ? (
        <div className="rounded-xl border border-[#D3DBD5] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF3EE] text-[#1E6B45]">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-[#16211B]">
            Alimento não encontrado
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#526058]">
            {isSearchMode
              ? `Não encontramos "${activeQuery}" na base atual do Delícia. Verifique a ortografia ou pesquise pelo nome simples do alimento (ex.: "maçã", "pera", "feijão", "aveia").`
              : 'Nenhum alimento corresponde simultaneamente ao grupo e ao objetivo selecionados.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {isSearchMode ? (
              <>
                {['Maçã', 'Pera', 'Banana', 'Abacate', 'Batata-doce'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onQuickSearch(term)}
                    className="rounded-lg border border-[#C7D1C9] bg-[#F7F8F6] px-3.5 py-2 text-sm font-medium text-[#1E6B45] hover:bg-[#EFF3EE] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Pesquisar {term}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="rounded-lg bg-[#1E6B45] px-4 py-2 text-sm font-medium text-white hover:bg-[#175536] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Ver todos os alimentos
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('Todos');
                  onGoalChange('todos');
                }}
                className="rounded-lg bg-[#1E6B45] px-4 py-2 text-sm font-medium text-white hover:bg-[#175536] transition-colors whitespace-nowrap cursor-pointer"
              >
                Redefinir filtros
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foods.map((food) => (
            <button
              key={food.id}
              type="button"
              onClick={() => onSelectFood(food)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#D3DBD5] bg-white text-left transition-all duration-150 hover:border-[#1E6B45] hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B45]"
            >
              <FoodVisual food={food} compact className="h-44 w-full" />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#526058]">
                    <span>{food.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{food.preparationState}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#16211B] group-hover:text-[#1E6B45] transition-colors">
                    {food.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#38463F]">
                    {food.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#E2E7E3] pt-3.5">
                  <div>
                    <span className="font-mono text-sm font-medium text-[#16211B] tabular-nums">
                      {food.calories.per100g} kcal
                    </span>
                    <span className="ml-1 text-xs text-[#526058]">/ 100 g</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-sm font-medium text-[#1E6B45] tabular-nums">
                      {food.calories.perPortion} kcal
                    </span>
                    <span className="ml-1 text-xs text-[#526058]">
                      / {food.calories.portionGrams} g
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

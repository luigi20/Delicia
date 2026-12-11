import { useEffect, useRef, useState } from 'react';
import heroImage from './assets/images/hero_botanical_foods_1797026297200.jpg';
import { FoodCatalog } from './components/FoodCatalog';
import { FoodDetailView } from './components/FoodDetailView';
import { FoodSearchBar } from './components/FoodSearchBar';
import { MethodologySection } from './components/MethodologySection';
import { ThemeToggle, type ThemeMode } from './components/ThemeToggle';
import { TopNav } from './components/TopNav';
import { FOODS_DATABASE } from './data/foods';
import type { DietGoalKey, FoodCategory, FoodItem } from './types/food';
import {
  filterCatalogFoods,
  normalizeText,
  searchFoods,
} from './utils/searchFoods';

const HERO_IMAGE_PATH = heroImage;

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('delicia-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'Todos'>('Todos');
  const [selectedGoal, setSelectedGoal] = useState<DietGoalKey | 'todos'>('todos');
  const [heroImgError, setHeroImgError] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('delicia-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  function handleQueryChange(value: string) {
    setQuery(value);
    if (validationError && value.trim().length > 0) {
      setValidationError(null);
    }
    if (value.trim().length === 0 && submittedQuery !== null) {
      setSubmittedQuery(null);
    }
  }

  function handleSubmitSearch(rawValue: string) {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      setValidationError(
        'Digite o nome de um alimento (como maçã, pera, banana ou abacate) para pesquisar.',
      );
      searchInputRef.current?.focus();
      return;
    }

    setValidationError(null);
    const matches = searchFoods(trimmed);
    const normQuery = normalizeText(trimmed);

    if (
      matches.length === 1 ||
      (matches.length > 0 &&
        (normalizeText(matches[0].name) === normQuery ||
          matches[0].aliases.some((alias) => normalizeText(alias) === normQuery)))
    ) {
      setSelectedFood(matches[0]);
      setSubmittedQuery(trimmed);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSelectedFood(null);
    setSubmittedQuery(trimmed);
    setTimeout(() => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  function handleSelectFood(food: FoodItem) {
    setValidationError(null);
    setQuery(food.name);
    setSubmittedQuery(food.name);
    setSelectedFood(food);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleClearSearch() {
    setQuery('');
    setSubmittedQuery(null);
    setValidationError(null);
    setSelectedFood(null);
  }

  function handleGoHome() {
    handleClearSearch();
    setSelectedCategory('Todos');
    setSelectedGoal('todos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFocusSearch() {
    if (selectedFood) {
      setSelectedFood(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 180);
  }

  function handleNavigateSection(sectionId: string) {
    if (selectedFood) {
      setSelectedFood(null);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  const displayedFoods =
    submittedQuery && submittedQuery.trim().length > 0
      ? searchFoods(submittedQuery)
      : filterCatalogFoods(selectedCategory, selectedGoal);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#16211B] dark:bg-[#0D1410] dark:text-[#ECF1ED]">
      <TopNav
        onGoHome={handleGoHome}
        onFocusSearch={handleFocusSearch}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {selectedFood ? (
          <>
            <div className="border-b border-[#E2E7E3] bg-white dark:border-[#24332A] dark:bg-[#111A15]">
              <div className="mx-auto max-w-[1120px] px-4 py-4 sm:px-6 lg:px-8">
                <FoodSearchBar
                  query={query}
                  onQueryChange={handleQueryChange}
                  onSubmitSearch={handleSubmitSearch}
                  onSelectFood={handleSelectFood}
                  inputRef={searchInputRef}
                  quickExamples={[]}
                  validationError={validationError}
                />
              </div>
            </div>

            <FoodDetailView
              food={selectedFood}
              onBack={() => {
                setSelectedFood(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              theme={theme}
              onThemeChange={setTheme}
            />
          </>
        ) : (
          <>
            {/* Hero com barra de pesquisa principal */}
            <section className="border-b border-[#E2E7E3] bg-white dark:border-[#24332A] dark:bg-[#111A15]">
              <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:items-stretch lg:px-8">
                <div className="flex flex-col justify-center lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm font-medium text-[#1E6B45] dark:text-[#4ADE80]">
                      Educação alimentar baseada em evidências
                    </p>
                    <ThemeToggle theme={theme} onChange={setTheme} />
                  </div>

                  <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#16211B] dark:text-[#ECF1ED] sm:text-5xl text-balance">
                    Conheça os alimentos que nutrem o seu dia.
                  </h1>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#38463F] dark:text-[#BDCCC3] dark:tracking-[0.005em]">
                    Pesquise qualquer alimento da nossa base para consultar calorias por 100 g e por porção habitual, nutrientes essenciais, benefícios para a saúde, cuidados e formas práticas de consumo.
                  </p>

                  <div className="mt-7 max-w-xl">
                    <FoodSearchBar
                      query={query}
                      onQueryChange={handleQueryChange}
                      onSubmitSearch={handleSubmitSearch}
                      onSelectFood={handleSelectFood}
                      inputRef={searchInputRef}
                      validationError={validationError}
                    />
                  </div>

                  <p className="mt-6 text-xs leading-relaxed text-[#526058] dark:text-[#A8B7AE]">
                    Dados estruturados a partir das tabelas TACO, TBCA e USDA · Conteúdo educativo que não substitui orientação de nutricionista ou médico.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-64 w-full overflow-hidden rounded-2xl border border-[#E2E7E3] bg-[#EFF3EE] dark:border-[#24332A] dark:bg-[#19261F] lg:h-full lg:min-h-[380px]">
                    {!heroImgError ? (
                      <img
                        src={HERO_IMAGE_PATH}
                        alt="Alimentos frescos e naturais: maçãs, peras, bananas, abacate, batata-doce, aveia e espinafre"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                        <span className="font-display text-2xl font-semibold text-[#1E6B45] dark:text-[#4ADE80]">
                          Delícia
                        </span>
                        <span className="mt-2 text-sm text-[#526058] dark:text-[#A8B7AE]">
                          Guia educativo de alimentos e nutrição
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Resultados da pesquisa ou Catálogo completo */}
            <FoodCatalog
              foods={displayedFoods}
              activeQuery={submittedQuery}
              selectedCategory={selectedCategory}
              selectedGoal={selectedGoal}
              onCategoryChange={(cat) => {
                setSelectedCategory(cat);
                setSubmittedQuery(null);
              }}
              onGoalChange={(goal) => {
                setSelectedGoal(goal);
                setSubmittedQuery(null);
              }}
              onSelectFood={handleSelectFood}
              onClearSearch={handleClearSearch}
              onQuickSearch={(term) => {
                setQuery(term);
                handleSubmitSearch(term);
              }}
            />
          </>
        )}

        <MethodologySection />
      </main>

      <footer className="border-t border-[#E2E7E3] bg-[#F7F8F6] py-8 dark:border-[#24332A] dark:bg-[#0D1410]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#526058] dark:text-[#A8B7AE] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">Delícia</strong> — Aplicativo de Educação Alimentar · {FOODS_DATABASE.length} alimentos catalogados com fontes científicas.
          </p>
          <div className="flex items-center gap-4">
            <ThemeToggle theme={theme} onChange={setTheme} />
            <p>Conteúdo estritamente informativo e educativo.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import { DIET_GOAL_LABELS } from '../data/foods';
import type {
  CautionSeverity,
  DietGoalKey,
  EvidenceLevel,
  FoodItem,
} from '../types/food';
import { FoodVisual } from './FoodVisual';
import { ThemeToggle, type ThemeMode } from './ThemeToggle';

interface FoodDetailViewProps {
  food: FoodItem;
  onBack: () => void;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

type PortionMode = '100g' | 'habitual' | 'custom';

function EvidenceIndicator({ level }: { level: EvidenceLevel }) {
  if (level === 'Comprovado') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B45] dark:text-[#4ADE80]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Evidência científica sólida</span>
      </span>
    );
  }
  if (level === 'Moderado') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Evidência moderada</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
      <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Evidência limitada / em estudo</span>
    </span>
  );
}

function CautionLabel({ severity }: { severity: CautionSeverity }) {
  if (severity === 'Alergênico') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991B1B] dark:text-[#F87171]">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Alergênico</span>
      </span>
    );
  }
  if (severity === 'Restrição') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-[#FB923C]">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Restrição / Cuidado clínico</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Atenção no consumo</span>
    </span>
  );
}

export function FoodDetailView({
  food,
  onBack,
  theme,
  onThemeChange,
}: FoodDetailViewProps) {
  const [portionMode, setPortionMode] = useState<PortionMode>('habitual');
  const [customGrams, setCustomGrams] = useState<number>(food.calories.portionGrams);
  const [activeGoal, setActiveGoal] = useState<DietGoalKey | 'todos'>('todos');

  const activeGrams =
    portionMode === '100g'
      ? 100
      : portionMode === 'habitual'
        ? food.calories.portionGrams
        : customGrams;

  const scaleFactor = activeGrams / 100;
  const scaledCalories = Math.round(food.calories.per100g * scaleFactor);
  const formatGram = (val: number) =>
    (val * scaleFactor).toLocaleString('pt-BR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

  const goalKeys: DietGoalKey[] = [
    'emagrecimento',
    'massa_muscular',
    'saciedade',
    'alimentacao_equilibrada',
  ];

  const sectionLinks = [
    { id: 'sec-calorias', label: '01. Calorias' },
    { id: 'sec-nutrientes', label: '02. Nutrientes' },
    { id: 'sec-saude', label: '03. Saúde' },
    { id: 'sec-doencas', label: '04. Condições' },
    { id: 'sec-dieta', label: '05. Dieta' },
    { id: 'sec-cuidados', label: '06. Cuidados' },
    { id: 'sec-consumo', label: '07. Consumo' },
  ];

  return (
    <article className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1E6B45] hover:text-[#16211B] dark:text-[#4ADE80] dark:hover:text-[#ECF1ED] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para a busca e catálogo</span>
        </button>

        <ThemeToggle theme={theme} onChange={onThemeChange} />
      </div>

      {/* Cabeçalho da ficha do alimento */}
      <div className="grid grid-cols-1 gap-8 border-b border-[#E2E7E3] pb-10 dark:border-[#24332A] lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-5">
          <FoodVisual
            food={food}
            className="h-64 w-full rounded-xl border border-[#E2E7E3] dark:border-[#24332A] lg:h-full lg:min-h-[300px]"
          />
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526058] dark:text-[#A8B7AE]">
              <span>{food.category}</span>
              <span aria-hidden="true">·</span>
              <span>Preparo analisado: {food.preparationState}</span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#16211B] dark:text-[#ECF1ED] sm:text-4xl text-balance">
              {food.name}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#38463F] dark:text-[#BDCCC3] dark:tracking-[0.005em]">
              {food.summary}
            </p>
          </div>

          {/* Quadro comparativo rápido de calorias (100 g vs Porção Habitual) */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#D3DBD5] bg-white p-5 dark:border-[#24332A] dark:bg-[#151F1A] sm:grid-cols-2">
            <div>
              <div className="text-xs font-medium text-[#526058] dark:text-[#A8B7AE]">
                Referência padrão (100 g)
              </div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {food.calories.per100g} kcal
              </div>
              <div className="mt-1 text-xs text-[#526058] dark:text-[#A8B7AE]">
                Base comparativa para {food.preparationState.toLowerCase()}
              </div>
            </div>

            <div className="border-t border-[#E2E7E3] pt-4 dark:border-[#24332A] sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
              <div className="text-xs font-medium text-[#1E6B45] dark:text-[#4ADE80]">
                Porção habitual ({food.calories.portionLabel})
              </div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {food.calories.perPortion} kcal
              </div>
              <div className="mt-1 text-xs text-[#526058] dark:text-[#A8B7AE] tabular-nums">
                Peso considerado: {food.calories.portionGrams} g
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navegação rápida entre as 7 seções */}
      <nav
        aria-label="Seções da ficha nutricional"
        className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#E2E7E3] py-4 text-sm dark:border-[#24332A]"
      >
        {sectionLinks.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="font-medium text-[#526058] hover:text-[#1E6B45] hover:underline underline-offset-4 dark:text-[#A8B7AE] dark:hover:text-[#4ADE80] transition-colors whitespace-nowrap shrink-0"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-12">
        {/* 01. Calorias e impacto da porção/preparo */}
        <section id="sec-calorias" className="scroll-mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                01. Calorias por quantidade e preparo
              </h2>
              <p className="mt-1 text-sm text-[#526058] dark:text-[#A8B7AE]">
                Compare os valores por 100 g, por porção habitual ou ajuste a quantidade em gramas.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg bg-[#EAEFEA] p-1 dark:bg-[#151F1A] self-start">
              <button
                type="button"
                onClick={() => setPortionMode('100g')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  portionMode === '100g'
                    ? 'bg-white text-[#16211B] shadow-xs dark:bg-[#0D1410] dark:text-[#ECF1ED] dark:ring-1 dark:ring-[#2B3D33]'
                    : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
                }`}
              >
                Por 100 g
              </button>
              <button
                type="button"
                onClick={() => setPortionMode('habitual')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  portionMode === 'habitual'
                    ? 'bg-white text-[#16211B] shadow-xs dark:bg-[#0D1410] dark:text-[#ECF1ED] dark:ring-1 dark:ring-[#2B3D33]'
                    : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
                }`}
              >
                Porção ({food.calories.portionGrams} g)
              </button>
              <button
                type="button"
                onClick={() => setPortionMode('custom')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  portionMode === 'custom'
                    ? 'bg-white text-[#16211B] shadow-xs dark:bg-[#0D1410] dark:text-[#ECF1ED] dark:ring-1 dark:ring-[#2B3D33]'
                    : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
                }`}
              >
                Personalizar (g)
              </button>
            </div>
          </div>

          {portionMode === 'custom' && (
            <div className="mt-4 rounded-xl border border-[#D3DBD5] bg-white p-4 dark:border-[#24332A] dark:bg-[#151F1A]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <label
                  htmlFor="custom-grams-range"
                  className="font-medium text-[#16211B] dark:text-[#ECF1ED]"
                >
                  Quantidade consumida:
                </label>
                <span className="font-mono font-medium text-[#1E6B45] dark:text-[#4ADE80] tabular-nums">
                  {customGrams} g
                </span>
              </div>
              <input
                id="custom-grams-range"
                type="range"
                min={10}
                max={350}
                step={5}
                value={customGrams}
                onChange={(e) => setCustomGrams(Number(e.target.value))}
                className="mt-3 w-full accent-[#1E6B45] dark:accent-[#4ADE80] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-xs text-[#526058] dark:text-[#A8B7AE] tabular-nums">
                <span>10 g</span>
                <span>100 g</span>
                <span>200 g</span>
                <span>350 g</span>
              </div>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-[#D3DBD5] bg-white p-5 dark:border-[#24332A] dark:bg-[#151F1A] sm:grid-cols-5">
            <div>
              <div className="text-xs text-[#526058] dark:text-[#A8B7AE]">
                Energia ({activeGrams} g)
              </div>
              <div className="mt-1 font-mono text-xl font-medium text-[#1E6B45] dark:text-[#4ADE80] tabular-nums">
                {scaledCalories} kcal
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526058] dark:text-[#A8B7AE]">Carboidratos</div>
              <div className="mt-1 font-mono text-xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {formatGram(food.macrosPer100g.carbs)} g
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526058] dark:text-[#A8B7AE]">Proteínas</div>
              <div className="mt-1 font-mono text-xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {formatGram(food.macrosPer100g.protein)} g
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526058] dark:text-[#A8B7AE]">Fibras</div>
              <div className="mt-1 font-mono text-xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {formatGram(food.macrosPer100g.fiber)} g
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526058] dark:text-[#A8B7AE]">Gorduras totais</div>
              <div className="mt-1 font-mono text-xl font-medium text-[#16211B] dark:text-[#ECF1ED] tabular-nums">
                {formatGram(food.macrosPer100g.fat)} g
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
            <strong className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">
              Influência do preparo:{' '}
            </strong>
            {food.calories.prepNote}
          </p>
        </section>

        {/* 02. Benefícios nutricionais */}
        <section
          id="sec-nutrientes"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
            02. Benefícios nutricionais
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
            {food.nutritionalBenefits.overview}
          </p>

          <div className="mt-6 divide-y divide-[#E2E7E3] rounded-xl border border-[#D3DBD5] bg-white dark:divide-[#24332A] dark:border-[#24332A] dark:bg-[#151F1A]">
            {food.nutritionalBenefits.highlights.map((item) => (
              <div
                key={item.nutrient}
                className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <div className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                    {item.nutrient}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[#1E6B45] dark:text-[#4ADE80] tabular-nums">
                    {item.amountPer100g}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3] sm:col-span-8">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 03. Benefícios para a saúde */}
        <section
          id="sec-saude"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
            03. Benefícios para a saúde
          </h2>
          <p className="mt-1 text-sm text-[#526058] dark:text-[#A8B7AE]">
            Como os nutrientes deste alimento contribuem para o funcionamento do organismo.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {food.healthBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-[#D3DBD5] bg-white p-6 dark:border-[#24332A] dark:bg-[#151F1A]"
              >
                <EvidenceIndicator level={benefit.evidenceLevel} />
                <h3 className="mt-2.5 text-lg font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                  {benefit.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Relação com doenças e condições de saúde */}
        <section
          id="sec-doencas"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
            04. Relação com condições de saúde
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#526058] dark:text-[#A8B7AE]">
            Possíveis contribuições na prevenção ou no manejo alimentar, sempre com transparência sobre o grau de respaldo científico. Nenhum alimento substitui medicamentos ou tratamento médico.
          </p>

          <div className="mt-6 space-y-4">
            {food.diseaseRelations.map((rel) => (
              <div
                key={rel.condition}
                className="rounded-xl border border-[#D3DBD5] bg-white p-6 dark:border-[#24332A] dark:bg-[#151F1A]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                    {rel.condition}
                  </h3>
                  <EvidenceIndicator level={rel.evidenceLevel} />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                  {rel.mechanism}
                </p>
                {rel.limitationNote && (
                  <p className="mt-3 border-t border-[#E2E7E3] pt-3 text-xs leading-relaxed text-[#526058] dark:border-[#24332A] dark:text-[#A8B7AE]">
                    <strong className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                      Limite das evidências:{' '}
                    </strong>
                    {rel.limitationNote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 05. Ajuda na dieta e objetivos */}
        <section
          id="sec-dieta"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                05. Como ajuda nos objetivos alimentares
              </h2>
              <p className="mt-1 text-sm text-[#526058] dark:text-[#A8B7AE]">
                Filtre um objetivo específico ou visualize todos os papéis na alimentação.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAEFEA] p-1 dark:bg-[#151F1A] self-start">
              <button
                type="button"
                onClick={() => setActiveGoal('todos')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGoal === 'todos'
                    ? 'bg-white text-[#16211B] shadow-xs dark:bg-[#0D1410] dark:text-[#ECF1ED] dark:ring-1 dark:ring-[#2B3D33]'
                    : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
                }`}
              >
                Todos
              </button>
              {goalKeys.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveGoal(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeGoal === key
                      ? 'bg-white text-[#16211B] shadow-xs dark:bg-[#0D1410] dark:text-[#ECF1ED] dark:ring-1 dark:ring-[#2B3D33]'
                      : 'text-[#526058] hover:text-[#16211B] dark:text-[#A8B7AE] dark:hover:text-[#ECF1ED]'
                  }`}
                >
                  {DIET_GOAL_LABELS[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {goalKeys
              .filter((k) => activeGoal === 'todos' || activeGoal === k)
              .map((key) => (
                <div
                  key={key}
                  className="rounded-xl border border-[#D3DBD5] bg-white p-5 dark:border-[#24332A] dark:bg-[#151F1A]"
                >
                  <h3 className="text-base font-semibold text-[#1E6B45] dark:text-[#4ADE80]">
                    {DIET_GOAL_LABELS[key]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                    {food.dietSupport[key]}
                  </p>
                </div>
              ))}
          </div>
        </section>

        {/* 06. Restrições e cuidados */}
        <section
          id="sec-cuidados"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
            06. Restrições, alergias e cuidados
          </h2>
          <p className="mt-1 text-sm text-[#526058] dark:text-[#A8B7AE]">
            Situações em que o consumo exige moderação, adaptação de preparo ou acompanhamento profissional.
          </p>

          <div className="mt-6 space-y-4">
            {food.restrictionsAndCautions.map((caution) => (
              <div
                key={caution.topic}
                className="rounded-xl border border-[#D3DBD5] bg-white p-5 dark:border-[#24332A] dark:bg-[#151F1A]"
              >
                <CautionLabel severity={caution.severity} />
                <h3 className="mt-2 text-base font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                  {caution.topic}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                  {caution.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 07. Dicas de consumo */}
        <section
          id="sec-consumo"
          className="scroll-mt-24 border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]"
        >
          <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED]">
            07. Dicas práticas de consumo e combinações
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-[#D3DBD5] bg-white p-6 dark:border-[#24332A] dark:bg-[#151F1A]">
              <h3 className="text-base font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                Melhor preparo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                {food.consumptionTips.preparation}
              </p>
            </div>

            <div className="rounded-xl border border-[#D3DBD5] bg-white p-6 dark:border-[#24332A] dark:bg-[#151F1A]">
              <h3 className="text-base font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                Combinações inteligentes
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                {food.consumptionTips.combinations.map((combo) => (
                  <li key={combo} className="flex items-start gap-2">
                    <span
                      className="font-semibold text-[#1E6B45] dark:text-[#4ADE80] shrink-0"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{combo}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#D3DBD5] bg-white p-6 dark:border-[#24332A] dark:bg-[#151F1A]">
              <h3 className="text-base font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                Na rotina diária
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#38463F] dark:text-[#BDCCC3]">
                {food.consumptionTips.dailyInclusion}
              </p>
            </div>
          </div>
        </section>

        {/* Fontes e Aviso Educativo */}
        <section className="border-t border-[#E2E7E3] pt-10 dark:border-[#24332A]">
          <div className="rounded-xl border border-[#D3DBD5] bg-[#EFF3EE] p-6 dark:border-[#24332A] dark:bg-[#151F1A]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#16211B] dark:text-[#ECF1ED]">
              <BookOpen className="h-4 w-4 text-[#1E6B45] dark:text-[#4ADE80]" aria-hidden="true" />
              <span>Fontes de referência para este alimento</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-[#38463F] dark:text-[#BDCCC3]">
              {food.sources.map((src) => (
                <li key={src.name}>
                  <strong className="font-medium text-[#16211B] dark:text-[#ECF1ED]">
                    {src.name}:
                  </strong>{' '}
                  {src.detail}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#D3DBD5] pt-4 text-xs leading-relaxed text-[#526058] dark:border-[#24332A] dark:text-[#A8B7AE]">
              <strong className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">
                Aviso educativo:{' '}
              </strong>
              As informações apresentadas no Delícia têm finalidade exclusivamente educativa e informativa. Elas não constituem diagnóstico, prescrição dietética ou recomendação médica individualizada, nem substituem a orientação de nutricionista ou médico.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}

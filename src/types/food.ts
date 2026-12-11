export type FoodCategory =
  | 'Frutas'
  | 'Hortaliças'
  | 'Cereais e Tubérculos'
  | 'Proteínas'
  | 'Leguminosas'
  | 'Gorduras Boas e Sementes'
  | 'Laticínios';

export type EvidenceLevel = 'Comprovado' | 'Moderado' | 'Em estudo';

export type DietGoalKey =
  | 'emagrecimento'
  | 'massa_muscular'
  | 'saciedade'
  | 'alimentacao_equilibrada';

export type CautionSeverity = 'Atenção' | 'Restrição' | 'Alergênico';

export interface NutrientHighlight {
  nutrient: string;
  amountPer100g: string;
  role: string;
}

export interface HealthBenefitItem {
  title: string;
  explanation: string;
  evidenceLevel: EvidenceLevel;
}

export interface DiseaseRelationItem {
  condition: string;
  mechanism: string;
  evidenceLevel: EvidenceLevel;
  limitationNote?: string;
}

export interface CautionItem {
  topic: string;
  details: string;
  severity: CautionSeverity;
}

export interface FoodSourceRef {
  name: string;
  detail: string;
}

export interface FoodItem {
  id: string;
  name: string;
  aliases: string[];
  category: FoodCategory;
  preparationState: string;
  imageUrl?: string;
  botanicalPalette: {
    bg: string;
    fg: string;
    accent: string;
  };
  summary: string;
  calories: {
    per100g: number;
    portionLabel: string;
    portionGrams: number;
    perPortion: number;
    prepNote: string;
  };
  macrosPer100g: {
    carbs: number;
    protein: number;
    fat: number;
    fiber: number;
  };
  nutritionalBenefits: {
    overview: string;
    highlights: NutrientHighlight[];
  };
  healthBenefits: HealthBenefitItem[];
  diseaseRelations: DiseaseRelationItem[];
  dietSupport: Record<DietGoalKey, string>;
  featuredGoals?: DietGoalKey[];
  restrictionsAndCautions: CautionItem[];
  consumptionTips: {
    preparation: string;
    combinations: string[];
    dailyInclusion: string;
  };
  sources: FoodSourceRef[];
}

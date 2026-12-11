import type { DietGoalKey, FoodCategory, FoodItem } from '../types/food';
import { FOODS_PART_1 } from './foodsPart1';
import { FOODS_PART_2 } from './foodsPart2';

const FOOD_GOALS_BY_ID: Record<string, DietGoalKey[]> = {
  maca: ['emagrecimento', 'saciedade', 'alimentacao_equilibrada'],
  pera: ['emagrecimento', 'saciedade', 'alimentacao_equilibrada'],
  banana: ['massa_muscular', 'alimentacao_equilibrada'],
  abacate: ['saciedade', 'massa_muscular', 'alimentacao_equilibrada'],
  'batata-doce': ['massa_muscular', 'saciedade', 'alimentacao_equilibrada'],
  aveia: ['saciedade', 'emagrecimento', 'massa_muscular', 'alimentacao_equilibrada'],
  ovo: ['massa_muscular', 'saciedade', 'emagrecimento', 'alimentacao_equilibrada'],
  'peito-frango': ['massa_muscular', 'emagrecimento', 'saciedade'],
  'feijao-carioca': ['saciedade', 'emagrecimento', 'massa_muscular', 'alimentacao_equilibrada'],
  'arroz-integral': ['massa_muscular', 'saciedade', 'alimentacao_equilibrada'],
  brocolis: ['emagrecimento', 'saciedade', 'alimentacao_equilibrada'],
  laranja: ['emagrecimento', 'alimentacao_equilibrada'],
  mamao: ['emagrecimento', 'alimentacao_equilibrada'],
  morango: ['emagrecimento', 'alimentacao_equilibrada'],
  espinafre: ['emagrecimento', 'alimentacao_equilibrada'],
  cenoura: ['emagrecimento', 'saciedade', 'alimentacao_equilibrada'],
  tomate: ['emagrecimento', 'alimentacao_equilibrada'],
  salmao: ['massa_muscular', 'saciedade', 'alimentacao_equilibrada'],
  'azeite-oliva': ['saciedade', 'alimentacao_equilibrada'],
  'castanha-do-para': ['saciedade', 'emagrecimento', 'alimentacao_equilibrada'],
  chia: ['saciedade', 'emagrecimento', 'alimentacao_equilibrada'],
  'iogurte-natural': ['emagrecimento', 'massa_muscular', 'saciedade', 'alimentacao_equilibrada'],
  lentilha: ['saciedade', 'emagrecimento', 'massa_muscular', 'alimentacao_equilibrada'],
  'grao-de-bico': ['saciedade', 'massa_muscular', 'alimentacao_equilibrada'],
  mandioca: ['massa_muscular', 'alimentacao_equilibrada'],
  couve: ['emagrecimento', 'alimentacao_equilibrada'],
  beterraba: ['emagrecimento', 'massa_muscular', 'alimentacao_equilibrada'],
  melancia: ['emagrecimento', 'alimentacao_equilibrada'],
};

type RawFoodItem = Omit<FoodItem, 'featuredGoals'>;

function attachGoals(items: RawFoodItem[]): FoodItem[] {
  return items.map((item) => ({
    ...item,
    featuredGoals: FOOD_GOALS_BY_ID[item.id] ?? ['alimentacao_equilibrada'],
  }));
}

export const FOODS_DATABASE: FoodItem[] = attachGoals([
  ...(FOODS_PART_1 as RawFoodItem[]),
  ...(FOODS_PART_2 as RawFoodItem[]),
]);

export const FOOD_CATEGORIES: FoodCategory[] = [
  'Frutas',
  'Hortaliças',
  'Cereais e Tubérculos',
  'Proteínas',
  'Leguminosas',
  'Gorduras Boas e Sementes',
  'Laticínios',
];

export const DIET_GOAL_LABELS: Record<DietGoalKey, string> = {
  emagrecimento: 'Emagrecimento',
  massa_muscular: 'Ganho de massa muscular',
  saciedade: 'Saciedade',
  alimentacao_equilibrada: 'Alimentação equilibrada',
};

export const POPULAR_FOOD_IDS = [
  'maca',
  'pera',
  'banana',
  'abacate',
  'batata-doce',
  'aveia',
  'ovo',
  'feijao-carioca',
];

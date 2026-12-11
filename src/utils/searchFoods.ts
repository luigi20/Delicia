import { FOODS_DATABASE } from '../data/foods';
import type { DietGoalKey, FoodCategory, FoodItem } from '../types/food';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

export function searchFoods(query: string): FoodItem[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return [];
  }

  const scored = FOODS_DATABASE.map((food) => {
    const normName = normalizeText(food.name);
    const normAliases = food.aliases.map(normalizeText);
    const normCategory = normalizeText(food.category);

    let score = 0;

    if (normName === normalizedQuery || normAliases.includes(normalizedQuery)) {
      score = 100;
    } else if (
      normName.startsWith(normalizedQuery) ||
      normAliases.some((a) => a.startsWith(normalizedQuery))
    ) {
      score = 80;
    } else if (
      normName.includes(normalizedQuery) ||
      normAliases.some((a) => a.includes(normalizedQuery))
    ) {
      score = 60;
    } else {
      const tokens = normalizedQuery.split(' ').filter((t) => t.length >= 2);
      if (
        tokens.length > 0 &&
        tokens.every(
          (token) =>
            normName.includes(token) ||
            normAliases.some((a) => a.includes(token)) ||
            normCategory.includes(token),
        )
      ) {
        score = 40;
      }
    }

    return { food, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.food.name.localeCompare(b.food.name, 'pt-BR'));

  return scored.map((item) => item.food);
}

export function filterCatalogFoods(
  category: FoodCategory | 'Todos',
  goal: DietGoalKey | 'todos',
): FoodItem[] {
  return FOODS_DATABASE.filter((food) => {
    const matchesCategory = category === 'Todos' || food.category === category;
    const matchesGoal = goal === 'todos' || (food.featuredGoals ?? []).includes(goal);
    return matchesCategory && matchesGoal;
  });
}

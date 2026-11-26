import type { Ingredient, Recipe, Product, AppData } from '../types/models';
export const ingredientUnitCost = (ingredient: Ingredient): number => ingredient.packQuantity > 0 ? ingredient.packPrice / ingredient.packQuantity : 0;
export const recipeCost = (recipe: Recipe, data: AppData): number => recipe.ingredients.reduce((sum, line) => {
  const ingredient = data.ingredients.find(item => item.id === line.ingredientId);
  return sum + (ingredient ? ingredientUnitCost(ingredient) * line.quantity : 0);
}, 0);
export const productUnitCost = (product: Product, data: AppData): number => {
  const recipe = data.recipes.find(item => item.id === product.recipeId);
  const recipeCostPerServing = recipe ? recipeCost(recipe, data) / Math.max(1, recipe.servings) : 0;
  return recipeCostPerServing + product.laborCost + product.packagingCost + product.overheadCost;
};
export const suggestedPrice = (cost: number, marginPercent: number): number => cost / Math.max(0.01, 1 - marginPercent / 100);
export const actualMargin = (cost: number, price: number): number => price > 0 ? ((price - cost) / price) * 100 : 0;
export const formatMoney = (amount: number, currency = 'GHS'): string => new Intl.NumberFormat('en-GH', { style: 'currency', currency, maximumFractionDigits: 2 }).format(Number.isFinite(amount) ? amount : 0);

import { RECIPES, type Recipe } from '@/data/recipes';

// Fausse API : pas de réseau, mais un vrai délai, comme un serveur un peu lent.
const DELAY = 2000;

// Les recettes ajoutées vivent en mémoire tant que l'app tourne.
const recipes: Recipe[] = [...RECIPES];

// La fiche de la recette 7 a été supprimée côté serveur.
const DELETED_IDS = ['7'];

function wait() {
  return new Promise((resolve) => setTimeout(resolve, DELAY));
}

export async function fetchRecipes(): Promise<Recipe[]> {
  await wait();
  return [...recipes];
}

export async function fetchRecipe(id: string): Promise<Recipe> {
  await wait();
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe || DELETED_IDS.includes(id)) {
    throw new Error('Recette introuvable');
  }
  return recipe;
}

export async function addRecipe(input: { title: string; minutes: number }): Promise<Recipe> {
  await wait();
  const recipe: Recipe = {
    id: String(Date.now()),
    title: input.title,
    emoji: '🍽️',
    minutes: input.minutes,
    difficulty: 'Moyen',
    description: 'Recette ajoutée depuis l’app.',
    ingredients: [],
  };
  recipes.push(recipe);
  return recipe;
}

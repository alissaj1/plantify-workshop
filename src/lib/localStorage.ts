import { Recipe, UserProfile } from './types';

const KEYS = {
  profile: 'veggie-chef-profile',
  pantry: 'veggie-chef-pantry',
  preferences: 'veggie-chef-preferences',
  recipes: 'veggie-chef-recipes',
} as const;

function get<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Profile
export function getProfile(): UserProfile | null {
  return get<UserProfile | null>(KEYS.profile, null);
}

export function setProfile(profile: UserProfile): void {
  set(KEYS.profile, profile);
}

// Pantry
export function getPantry(): string[] {
  return get<string[]>(KEYS.pantry, []);
}

export function setPantry(items: string[]): void {
  set(KEYS.pantry, items);
}

// Preferences
export function getPreferences(): string {
  return get<string>(KEYS.preferences, '');
}

export function setPreferences(prefs: string): void {
  set(KEYS.preferences, prefs);
}

// Saved Recipes
export function getSavedRecipes(): Recipe[] {
  return get<Recipe[]>(KEYS.recipes, []);
}

export function saveRecipe(recipe: Recipe): void {
  const recipes = getSavedRecipes();
  if (!recipes.find(r => r.id === recipe.id)) {
    recipes.push({ ...recipe, starred: true });
    set(KEYS.recipes, recipes);
  }
}

export function removeRecipe(id: string): void {
  const recipes = getSavedRecipes().filter(r => r.id !== id);
  set(KEYS.recipes, recipes);
}

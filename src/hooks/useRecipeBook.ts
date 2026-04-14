'use client';

import { useLocalStorage } from './useLocalStorage';
import { Recipe } from '@/lib/types';

export function useRecipeBook() {
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('veggie-chef-recipes', []);

  const save = (recipe: Recipe) => {
    setRecipes(prev => {
      if (prev.find(r => r.id === recipe.id)) return prev;
      return [...prev, { ...recipe, starred: true }];
    });
  };

  const remove = (id: string) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
  };

  const isStarred = (id: string) => recipes.some(r => r.id === id);

  return { recipes, save, remove, isStarred };
}

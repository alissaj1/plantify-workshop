'use client';

import { Recipe } from '@/lib/types';
import RecipeCard from './RecipeCard';

interface Props {
  recipes: Recipe[];
  isStarred: (id: string) => boolean;
  onToggleStar: (recipe: Recipe) => void;
}

export default function RecipeList({ recipes, isStarred, onToggleStar }: Props) {
  if (recipes.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Your Recipes</h2>
      {recipes.map(recipe => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          starred={isStarred(recipe.id)}
          onToggleStar={() => onToggleStar(recipe)}
        />
      ))}
    </div>
  );
}

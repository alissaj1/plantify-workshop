'use client';

import Link from 'next/link';
import { useRecipeBook } from '@/hooks/useRecipeBook';
import RecipeCard from '@/components/RecipeCard';

export default function RecipeBookPage() {
  const { recipes, remove, isStarred } = useRecipeBook();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Recipe Book</h1>
      <p className="text-gray-500 text-sm mb-6">
        Your starred recipes, saved for next time.
      </p>

      {recipes.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">&#x1F4D6;</p>
          <p className="text-gray-500 mb-4">No saved recipes yet</p>
          <Link
            href="/generate"
            className="inline-block px-6 py-2.5 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors"
          >
            Generate some recipes
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {recipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              starred={isStarred(recipe.id)}
              onToggleStar={() => remove(recipe.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

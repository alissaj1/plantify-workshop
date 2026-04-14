'use client';

import { useState } from 'react';
import { Recipe } from '@/lib/types';
import { useProfile } from '@/hooks/useProfile';
import { useRecipeBook } from '@/hooks/useRecipeBook';
import UserNameInput from '@/components/UserNameInput';
import IngredientInput from '@/components/IngredientInput';
import PreferencesInput from '@/components/PreferencesInput';
import RecipeList from '@/components/RecipeList';
import ChatInterface from '@/components/ChatInterface';

export default function GeneratePage() {
  const { name, setName, pantry, setPantry, preferences, setPreferences } = useProfile();
  const { save, remove, isStarred } = useRecipeBook();

  const [fridgeItems, setFridgeItems] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (fridgeItems.length === 0) {
      setError('Add at least one ingredient from your fridge!');
      return;
    }

    setLoading(true);
    setError('');
    setRecipes([]);

    try {
      const res = await fetch('/api/generate-recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fridgeIngredients: fridgeItems,
          pantryItems: pantry,
          preferences,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to generate recipes');
      }

      const data = await res.json();
      setRecipes(data.recipes);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const toggleStar = (recipe: Recipe) => {
    if (isStarred(recipe.id)) {
      remove(recipe.id);
    } else {
      save(recipe);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* User greeting / name input */}
        <UserNameInput name={name} onSave={setName} />

        {/* Pantry staples */}
        <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100">
          <IngredientInput
            ingredients={pantry}
            onChange={setPantry}
            label="&#x1F3E0; Pantry Staples (saved across sessions)"
            placeholder="Add pantry staple... (oil, salt, rice, etc.)"
          />
        </div>

        {/* Preferences */}
        <PreferencesInput value={preferences} onChange={setPreferences} />

        {/* Fridge ingredients */}
        <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100">
          <IngredientInput
            ingredients={fridgeItems}
            onChange={setFridgeItems}
            label="&#x1F96C; What's in your fridge?"
            placeholder="Add vegetable or ingredient..."
          />
        </div>

        {/* Generate button */}
        <button
          onClick={generate}
          disabled={loading || fridgeItems.length === 0}
          className="w-full py-3 bg-emerald-500 text-white rounded-2xl font-semibold text-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Cooking up recipes...
            </>
          ) : (
            <>&#x2728; Generate Recipes</>
          )}
        </button>

        {error && (
          <div className="text-red-500 text-sm text-center bg-red-50 rounded-xl p-3">
            {error}
          </div>
        )}

        {/* Recipe results */}
        <RecipeList
          recipes={recipes}
          isStarred={isStarred}
          onToggleStar={toggleStar}
        />

        {/* Chat */}
        {recipes.length > 0 && <ChatInterface recipes={recipes} />}
      </div>
    </div>
  );
}

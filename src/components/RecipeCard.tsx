'use client';

import { useState } from 'react';
import { Recipe } from '@/lib/types';
import StarButton from './StarButton';

interface Props {
  recipe: Recipe;
  starred: boolean;
  onToggleStar: () => void;
}

export default function RecipeCard({ recipe, starred, onToggleStar }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
    >
      <div
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between p-5 cursor-pointer"
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-lg">{recipe.name}</h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {recipe.prepTime}
            </span>
            <span className="text-sm text-gray-400">{recipe.description}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 ml-4">
          <StarButton starred={starred} onToggle={onToggleStar} />
          <svg
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 border-t border-gray-50 pt-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-emerald-700 uppercase tracking-wide mb-2">Ingredients</h4>
                <ul className="space-y-1">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">&#x2022;</span>
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-emerald-700 uppercase tracking-wide mb-2">Instructions</h4>
                <ol className="space-y-2">
                  {recipe.instructions.map((step, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-emerald-500 font-semibold text-xs mt-0.5 min-w-[20px]">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

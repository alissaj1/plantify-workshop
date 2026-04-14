'use client';

import { useState } from 'react';

interface Props {
  ingredients: string[];
  onChange: (ingredients: string[]) => void;
  label: string;
  placeholder?: string;
}

export default function IngredientInput({ ingredients, onChange, label, placeholder = 'Add an ingredient...' }: Props) {
  const [input, setInput] = useState('');

  const add = () => {
    const items = input
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(s => s && !ingredients.some(i => i.toLowerCase() === s));
    if (items.length > 0) {
      onChange([...ingredients, ...items]);
      setInput('');
    }
  };

  const remove = (index: number) => {
    onChange(ingredients.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder={placeholder}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white"
        />
        <button
          onClick={add}
          className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
        >
          Add
        </button>
      </div>
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {ingredients.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm border border-emerald-200"
            >
              {item}
              <button
                onClick={() => remove(i)}
                className="ml-1 text-emerald-400 hover:text-emerald-700 transition-colors"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

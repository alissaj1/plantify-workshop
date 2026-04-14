'use client';

import Link from 'next/link';
import { useProfile } from '@/hooks/useProfile';

export default function HomePage() {
  const { name } = useProfile();

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
      <div className="text-center max-w-xl">
        <p className="text-6xl mb-6">&#x1F331;</p>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Veggie Chef
        </h1>
        <p className="text-lg text-gray-500 mb-8">
          {name
            ? `Welcome back, ${name}! Ready to cook something amazing?`
            : 'Turn your fridge ingredients into delicious vegetarian meals with AI-powered recipe generation.'}
        </p>

        <div className="space-y-4 text-left max-w-sm mx-auto mb-10">
          {[
            { emoji: '\u{1F96C}', text: "Enter what's in your fridge and pantry" },
            { emoji: '\u2728', text: 'Get personalized vegetarian recipes instantly' },
            { emoji: '\u{1F4AC}', text: 'Ask follow-up questions about any recipe' },
            { emoji: '\u2B50', text: 'Save your favorites to your recipe book' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xl">{item.emoji}</span>
              <span className="text-gray-600">{item.text}</span>
            </div>
          ))}
        </div>

        <Link
          href="/generate"
          className="inline-block px-8 py-3 bg-emerald-500 text-white rounded-2xl font-semibold text-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/25"
        >
          Start Cooking
        </Link>
      </div>
    </div>
  );
}

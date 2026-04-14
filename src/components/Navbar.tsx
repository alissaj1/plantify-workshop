'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRecipeBook } from '@/hooks/useRecipeBook';

export default function Navbar() {
  const pathname = usePathname();
  const { recipes } = useRecipeBook();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/generate', label: 'Generate' },
    { href: '/recipe-book', label: 'Recipe Book' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-emerald-600 flex items-center gap-2">
          <span className="text-2xl">&#x1F331;</span>
          Veggie Chef
        </Link>
        <div className="flex items-center gap-1">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {link.label}
              {link.href === '/recipe-book' && recipes.length > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-xs bg-amber-400 text-white rounded-full font-semibold">
                  {recipes.length}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
